import type { AppRouter } from "@stockshift/api/router";
import type { inferRouterOutputs } from "@trpc/server";

export type DashboardOverviewData =
  inferRouterOutputs<AppRouter>["dashboard"]["overview"];
