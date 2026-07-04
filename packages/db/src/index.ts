import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

export type { Prisma } from "../generated/prisma/client";
export {
  BillingProvider,
  BusinessType,
  CloseoutStatus,
  ConflictStatus,
  InventoryMovementType,
  PaymentMethod,
  ProductStatus,
  SaleStatus,
  ShiftStatus,
  SubscriptionPlan,
  SubscriptionStatus,
  SyncItemStatus,
  UnitKind,
  UserRole,
} from "../generated/prisma/enums";
export { PrismaClient };
export * from "./queries";

const globalForDb = globalThis as typeof globalThis & {
  stockshiftDb?: PrismaClient;
};

export function createDbClient(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error("DATABASE_URL is required to create a Prisma client.");
  }

  const adapter = new PrismaPg({ connectionString });

  return new PrismaClient({ adapter });
}

export function getDbClient() {
  if (!globalForDb.stockshiftDb) {
    globalForDb.stockshiftDb = createDbClient();
  }

  return globalForDb.stockshiftDb;
}
