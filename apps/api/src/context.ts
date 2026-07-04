import { auth } from "@stockshift/auth";
import { getDbClient, type UserRole } from "@stockshift/db";

type BetterAuthSession = NonNullable<
  Awaited<ReturnType<typeof auth.api.getSession>>
>;

export type ApiBusinessContext = {
  id: string;
  role: UserRole;
  slug: string;
} | null;

export type ApiContext = {
  business: ApiBusinessContext;
  requestId: string;
  session: BetterAuthSession | null;
  user: BetterAuthSession["user"] | null;
};

export async function createContext(request?: Request): Promise<ApiContext> {
  const session = request
    ? await auth.api.getSession({
        headers: request.headers,
      })
    : null;
  const db = getDbClient();
  const membership = session?.user
    ? await db.businessMembership.findFirst({
        orderBy: {
          createdAt: "asc",
        },
        select: {
          business: {
            select: {
              id: true,
              slug: true,
            },
          },
          role: true,
        },
        where: {
          isActive: true,
          userId: session.user.id,
        },
      })
    : null;

  return {
    business: membership
      ? {
          id: membership.business.id,
          role: membership.role,
          slug: membership.business.slug,
        }
      : null,
    requestId: crypto.randomUUID(),
    session,
    user: session?.user ?? null,
  };
}
