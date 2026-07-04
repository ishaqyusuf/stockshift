import { onboardingSchema } from "@stockshift/api/schemas";
import { auth } from "@stockshift/auth";
import { getDbClient } from "@stockshift/db";

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || `business-${crypto.randomUUID().slice(0, 8)}`
  );
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = onboardingSchema.safeParse(await request.json());

  if (!parsed.success) {
    return Response.json(
      {
        error: parsed.error.issues[0]?.message ?? "Invalid onboarding payload",
      },
      { status: 400 },
    );
  }

  const db = getDbClient();
  const existingMembership = await db.businessMembership.findFirst({
    include: {
      business: {
        select: {
          id: true,
          slug: true,
        },
      },
    },
    where: {
      isActive: true,
      userId: session.user.id,
    },
  });

  if (existingMembership) {
    const business = await db.business.update({
      data: {
        type: parsed.data.businessType,
        currencyCode: parsed.data.currencyCode,
        name: parsed.data.businessName,
        timezone: parsed.data.timezone,
      },
      select: {
        id: true,
        slug: true,
      },
      where: {
        id: existingMembership.business.id,
      },
    });

    return Response.json({
      business,
      ok: true,
      workspace: business,
    });
  }

  const baseSlug = slugify(parsed.data.businessName);
  const slug = `${baseSlug}-${crypto.randomUUID().slice(0, 6)}`;
  const business = await db.$transaction(async (tx) => {
    const created = await tx.business.create({
      data: {
        type: parsed.data.businessType,
        currencyCode: parsed.data.currencyCode,
        name: parsed.data.businessName,
        slug,
        timezone: parsed.data.timezone,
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

  return Response.json({
    business,
    ok: true,
    workspace: business,
  });
}
