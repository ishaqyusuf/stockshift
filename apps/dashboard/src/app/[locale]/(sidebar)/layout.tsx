import { auth } from "@stockshift/auth";
import { getDbClient } from "@stockshift/db";
import { IdentifyUser } from "@stockshift/events/client";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";

export default async function SidebarLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const db = getDbClient();
  const membership = await db.businessMembership.findFirst({
    include: {
      business: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
    where: {
      isActive: true,
      userId: session.user.id,
    },
  });

  if (!membership) {
    redirect("/onboarding");
  }

  return (
    <div className="relative">
      <IdentifyUser
        userId={session.user.id}
        workspaceId={membership.business.id}
        workspaceSlug={membership.business.slug}
      />
      <Sidebar />
      <div className="pb-4 md:ml-[70px]">
        <Header />
        <div className="px-4 md:px-8">{children}</div>
      </div>
    </div>
  );
}
