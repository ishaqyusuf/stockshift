import { createContext } from "@stockshift/api/context";
import { appRouter } from "@stockshift/api/router";
import { headers } from "next/headers";

export async function getServerCaller() {
  const requestHeaders = await headers();
  const request = new Request("http://dashboard.stockshift.local/api/trpc", {
    headers: requestHeaders,
  });
  const context = await createContext(request);

  return appRouter.createCaller(context);
}
