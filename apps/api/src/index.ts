import { auth, getTrustedOrigins } from "@stockshift/auth";
import { getDbClient } from "@stockshift/db";
import { getDevAppUrlStrings } from "@stockshift/utils";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { type Context, Hono } from "hono";
import { cors } from "hono/cors";
import { createContext } from "./context";
import { appRouter } from "./routers/_app";
import { onboardingSchema } from "./schemas";

const app = new Hono();
const trustedOrigins = getTrustedOrigins();

app.use(
  "/api/*",
  cors({
    allowHeaders: ["Content-Type", "Authorization", "x-trpc-source"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    credentials: true,
    origin: (origin) => {
      return trustedOrigins.includes(origin) ? origin : trustedOrigins[0];
    },
  }),
);

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || `business-${crypto.randomUUID().slice(0, 8)}`
  );
}

app.get("/health", (c) => {
  const urls = getDevAppUrlStrings();

  return c.json({
    ok: true,
    service: "stockshift-api",
    urls,
  });
});

function handleTrpcRequest(c: Context) {
  return fetchRequestHandler({
    createContext: () => createContext(c.req.raw),
    endpoint: c.req.path.startsWith("/api/trpc") ? "/api/trpc" : "/trpc",
    req: c.req.raw,
    router: appRouter,
  });
}

app.all("/api/trpc/*", handleTrpcRequest);
app.all("/trpc/*", handleTrpcRequest);

app.on(["GET", "POST"], "/api/auth/*", (c) => {
  return auth.handler(c.req.raw);
});

app.post("/api/onboarding", async (c) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session?.user) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  const parsed = onboardingSchema.safeParse(await c.req.json());

  if (!parsed.success) {
    return c.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid onboarding payload",
      },
      400,
    );
  }

  const db = getDbClient();
  const existingMembership = await db.businessMembership.findFirst({
    include: { business: true },
    orderBy: { createdAt: "asc" },
    where: { userId: session.user.id },
  });

  if (existingMembership) {
    const business = await db.business.update({
      data: {
        currencyCode: parsed.data.currencyCode,
        name: parsed.data.businessName,
        timezone: parsed.data.timezone,
        type: parsed.data.businessType,
      },
      select: {
        id: true,
        slug: true,
      },
      where: {
        id: existingMembership.businessId,
      },
    });

    return c.json({ business, ok: true });
  }

  const slug = `${slugify(parsed.data.businessName)}-${crypto.randomUUID().slice(0, 6)}`;

  const business = await db.$transaction(async (tx) => {
    const created = await tx.business.create({
      data: {
        currencyCode: parsed.data.currencyCode,
        name: parsed.data.businessName,
        slug,
        timezone: parsed.data.timezone,
        type: parsed.data.businessType,
      },
      select: {
        id: true,
        slug: true,
      },
    });

    await tx.businessMembership.create({
      data: {
        businessId: created.id,
        role: "owner",
        userId: session.user.id,
      },
    });

    return created;
  });

  return c.json({ business, ok: true });
});

export default {
  fetch: app.fetch,
  port: Number(process.env.PORT ?? 4092),
};

export { app };
