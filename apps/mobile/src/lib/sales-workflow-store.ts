import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type UnitCode = "bag" | "half_bag" | "quarter_bag";
export type ShiftStatus = "not_started" | "open" | "closed";
export type SyncStatus = "conflict" | "failed" | "queued" | "synced" | "syncing";
export type SyncActionType =
  | "shift.clock_in"
  | "inventory.opening_count"
  | "inventory.rebag"
  | "sale.create"
  | "closeout.submit";
export type SyncEntityType =
  | "closeout"
  | "inventory_movement"
  | "sale"
  | "shift";

const syncActionTypes: SyncActionType[] = [
  "shift.clock_in",
  "inventory.opening_count",
  "inventory.rebag",
  "sale.create",
  "closeout.submit",
];

const syncEntityTypes: SyncEntityType[] = [
  "closeout",
  "inventory_movement",
  "sale",
  "shift",
];

export type ProductStock = Record<UnitCode, number>;

export type MobileProduct = {
  id: string;
  name: string;
  pricesMinor: ProductStock;
  stock: ProductStock;
};

export type MobileSale = {
  id: string;
  createdAt: string;
  paymentMethod: "cash" | "transfer" | "credit";
  productId: string;
  quantity: number;
  totalMinor: number;
  unit: UnitCode;
  unitPriceMinor: number;
};

export type SyncQueueItem = {
  action?: SyncActionType;
  actionType: SyncActionType;
  createdAt: string;
  deviceId: string;
  entityId?: string;
  entityType: SyncEntityType;
  errorMessage?: string;
  id: string;
  idempotencyKey: string;
  label: string;
  lastAttemptAt?: string;
  payloadJson: Record<string, unknown>;
  status: SyncStatus;
  syncedAt?: string;
};

export type MobileShift = {
  closedAt?: string;
  clockedInAt?: string;
  closeoutSubmitted: boolean;
  localId?: string;
  openingInventoryConfirmed: boolean;
  status: ShiftStatus;
};

type SalesWorkflowState = {
  deviceId: string;
  products: MobileProduct[];
  sales: MobileSale[];
  shift: MobileShift;
  syncQueue: SyncQueueItem[];
  clockIn: () => void;
  confirmOpeningInventory: () => void;
  markSyncFailed: (
    failures: Array<{
      errorMessage?: string;
      id: string;
      status?: Extract<SyncStatus, "conflict" | "failed">;
    }>,
  ) => void;
  markSyncing: (ids: string[]) => void;
  markSynced: (ids?: string[]) => void;
  rebagDemoStock: () => void;
  recordDemoSale: () => void;
  resetDemo: () => void;
  submitCloseout: () => void;
};

export type SyncQueueMutationInput = {
  actionType: SyncActionType;
  deviceId: string;
  entityId?: string;
  entityType: SyncEntityType;
  idempotencyKey: string;
  payloadJson: Record<string, unknown>;
};

const unitToBase: Record<UnitCode, number> = {
  bag: 1,
  half_bag: 0.5,
  quarter_bag: 0.25,
};

const unitLabel: Record<UnitCode, string> = {
  bag: "bag",
  half_bag: "half bag",
  quarter_bag: "quarter bag",
};

const initialProducts: MobileProduct[] = [
  {
    id: "rabbit-grower",
    name: "Rabbit Grower 25kg",
    pricesMinor: {
      bag: 750_000,
      half_bag: 390_000,
      quarter_bag: 200_000,
    },
    stock: {
      bag: 28,
      half_bag: 18,
      quarter_bag: 8,
    },
  },
  {
    id: "starter-feed",
    name: "Starter Feed 20kg",
    pricesMinor: {
      bag: 680_000,
      half_bag: 350_000,
      quarter_bag: 180_000,
    },
    stock: {
      bag: 16,
      half_bag: 10,
      quarter_bag: 12,
    },
  },
];

const initialShift: MobileShift = {
  closeoutSubmitted: false,
  openingInventoryConfirmed: false,
  status: "not_started",
};

function isSyncActionType(value: unknown): value is SyncActionType {
  return (
    typeof value === "string" &&
    syncActionTypes.includes(value as SyncActionType)
  );
}

function isSyncEntityType(value: unknown): value is SyncEntityType {
  return (
    typeof value === "string" &&
    syncEntityTypes.includes(value as SyncEntityType)
  );
}

function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function queueItem(input: {
  actionType: SyncActionType;
  deviceId: string;
  entityId?: string;
  entityType: SyncEntityType;
  label: string;
  payloadJson: Record<string, unknown>;
}): SyncQueueItem {
  const entityId = input.entityId ?? createId(input.entityType);

  return {
    action: input.actionType,
    actionType: input.actionType,
    createdAt: nowIso(),
    deviceId: input.deviceId,
    entityId,
    entityType: input.entityType,
    id: createId("sync"),
    idempotencyKey: `${input.deviceId}:${input.actionType}:${entityId}`,
    label,
    payloadJson: input.payloadJson,
    status: "queued",
  };
}

function cloneProducts(products: MobileProduct[]) {
  return products.map((product) => ({
    ...product,
    pricesMinor: { ...product.pricesMinor },
    stock: { ...product.stock },
  }));
}

function normalizePersistedWorkflowState(
  persistedState: unknown,
): Partial<SalesWorkflowState> {
  if (!persistedState || typeof persistedState !== "object") return {};

  const state = persistedState as Partial<SalesWorkflowState>;
  const deviceId =
    typeof state.deviceId === "string" ? state.deviceId : createId("device");
  const sales = (state.sales ?? []).map((sale) => ({
    ...sale,
    unitPriceMinor:
      sale.unitPriceMinor ??
      Math.round(sale.totalMinor / Math.max(1, sale.quantity)),
  }));
  const syncQueue = (state.syncQueue ?? []).map((item) => {
    const actionType = isSyncActionType(item.actionType)
      ? item.actionType
      : isSyncActionType(item.action)
        ? item.action
        : "sale.create";
    const entityType = isSyncEntityType(item.entityType)
      ? item.entityType
      : "sale";
    const entityId =
      typeof item.entityId === "string"
        ? item.entityId
        : item.id || createId(entityType);

    return {
      action: actionType,
      actionType,
      createdAt: item.createdAt ?? nowIso(),
      deviceId: item.deviceId ?? deviceId,
      entityId,
      entityType,
      id: item.id ?? createId("sync"),
      idempotencyKey:
        item.idempotencyKey ?? `${deviceId}:${actionType}:${entityId}`,
      label: item.label ?? actionType,
      lastAttemptAt: item.lastAttemptAt,
      payloadJson: item.payloadJson ?? {
        migratedFromLocalDemo: true,
        originalAction: item.action ?? actionType,
      },
      status: item.status ?? "queued",
      syncedAt: item.syncedAt,
    } satisfies SyncQueueItem;
  });

  return {
    ...state,
    deviceId,
    sales,
    shift: state.shift ?? initialShift,
    syncQueue,
  };
}

export function formatMoney(minor: number) {
  return new Intl.NumberFormat("en-NG", {
    currency: "NGN",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(minor / 100);
}

export function formatUnit(code: UnitCode) {
  return unitLabel[code];
}

export function totalBaseStock(products: MobileProduct[]) {
  return products.reduce(
    (total, product) =>
      total +
      product.stock.bag * unitToBase.bag +
      product.stock.half_bag * unitToBase.half_bag +
      product.stock.quarter_bag * unitToBase.quarter_bag,
    0,
  );
}

export function totalSalesMinor(sales: MobileSale[]) {
  return sales.reduce((total, sale) => total + sale.totalMinor, 0);
}

export function totalSalesBaseUnits(sales: MobileSale[]) {
  return sales.reduce(
    (total, sale) => total + sale.quantity * unitToBase[sale.unit],
    0,
  );
}

export function stockSummary(product: MobileProduct) {
  return `${product.stock.bag} full, ${product.stock.half_bag} half, ${product.stock.quarter_bag} quarter`;
}

export function getRepStats(state: Pick<SalesWorkflowState, "products" | "sales" | "syncQueue">) {
  const baseStock = totalBaseStock(state.products);
  const salesBase = totalSalesBaseUnits(state.sales);
  const queued = state.syncQueue.filter((item) =>
    isSyncPendingStatus(item.status),
  ).length;

  return [
    {
      detail: `${salesBase.toFixed(2)} bag-equivalent sold`,
      label: "Sales today",
      value: formatMoney(totalSalesMinor(state.sales)),
    },
    {
      detail: stockSummary(state.products[0] ?? initialProducts[0]),
      label: "Inventory",
      value: `${baseStock.toFixed(2)} bags`,
    },
    {
      detail: queued > 0 ? "Sync when network returns" : "All records synced",
      label: "Offline queue",
      value: String(queued),
    },
  ];
}

export function isSyncPendingStatus(status: SyncStatus) {
  return status !== "synced";
}

export function getSyncableQueueItems(syncQueue: SyncQueueItem[]) {
  return syncQueue.filter(
    (item) => item.status === "queued" || item.status === "failed",
  );
}

export function getQueuedSyncInputs(
  syncQueue: SyncQueueItem[],
): SyncQueueMutationInput[] {
  return getSyncableQueueItems(syncQueue).map((item) => ({
    actionType: item.actionType,
    deviceId: item.deviceId,
    entityId: item.entityId,
    entityType: item.entityType,
    idempotencyKey: item.idempotencyKey,
    payloadJson: item.payloadJson,
  }));
}

export const useSalesWorkflowStore = create<SalesWorkflowState>()(
  persist(
    (set) => ({
      deviceId: createId("device"),
      products: initialProducts,
      sales: [],
      shift: initialShift,
      syncQueue: [],
      clockIn: () =>
        set((state) => {
          if (state.shift.status === "open") return state;

          const clockedInAt = nowIso();
          const shiftLocalId = state.shift.localId ?? createId("shift");

          return {
            shift: {
              closeoutSubmitted: false,
              clockedInAt,
              localId: shiftLocalId,
              openingInventoryConfirmed: true,
              status: "open",
            },
            syncQueue: [
              queueItem({
                actionType: "shift.clock_in",
                deviceId: state.deviceId,
                entityId: shiftLocalId,
                entityType: "shift",
                label: "Clock-in and opening inventory confirmed",
                payloadJson: {
                  clockedInAt,
                  deviceId: state.deviceId,
                  localShiftId: shiftLocalId,
                  openingInventoryConfirmed: true,
                },
              }),
              ...state.syncQueue,
            ],
          };
        }),
      confirmOpeningInventory: () =>
        set((state) => {
          const confirmedAt = nowIso();
          const shiftLocalId = state.shift.localId ?? createId("shift");

          return {
            shift: {
              ...state.shift,
              localId: shiftLocalId,
              openingInventoryConfirmed: true,
              status:
                state.shift.status === "not_started"
                  ? "open"
                  : state.shift.status,
            },
            syncQueue: [
              queueItem({
                actionType: "inventory.opening_count",
                deviceId: state.deviceId,
                entityId: shiftLocalId,
                entityType: "shift",
                label: "Opening inventory confirmed",
                payloadJson: {
                  confirmedAt,
                  counts: state.products.flatMap((product) =>
                    (Object.keys(product.stock) as UnitCode[]).map((unit) => ({
                      actualQtyUnit: product.stock[unit],
                      expectedQtyUnit: product.stock[unit],
                      localProductId: product.id,
                      localUnitCode: unit,
                    })),
                  ),
                  localShiftId: shiftLocalId,
                },
              }),
              ...state.syncQueue,
            ],
          };
        }),
      markSyncFailed: (failures) =>
        set((state) => ({
          syncQueue: state.syncQueue.map((item) => {
            const failure = failures.find((entry) => entry.id === item.id);
            if (!failure) return item;

            return {
              ...item,
              errorMessage: failure.errorMessage ?? "Sync failed",
              status: failure.status ?? "failed",
            };
          }),
        })),
      markSyncing: (ids) =>
        set((state) => ({
          syncQueue: state.syncQueue.map((item) =>
            ids.includes(item.id)
              ? {
                  ...item,
                  errorMessage: undefined,
                  lastAttemptAt: nowIso(),
                  status: "syncing",
                }
              : item,
          ),
        })),
      markSynced: (ids) =>
        set((state) => ({
          syncQueue: state.syncQueue.map((item) => ({
            ...item,
            errorMessage:
              !ids || ids.includes(item.id) ? undefined : item.errorMessage,
            status: !ids || ids.includes(item.id) ? "synced" : item.status,
            syncedAt: !ids || ids.includes(item.id) ? nowIso() : item.syncedAt,
          })),
        })),
      rebagDemoStock: () =>
        set((state) => {
          const products = cloneProducts(state.products);
          const product = products[0];
          if (!product || product.stock.bag < 1) return state;

          const movementId = createId("movement");
          const occurredAt = nowIso();
          product.stock.bag -= 1;
          product.stock.half_bag += 2;

          return {
            products,
            syncQueue: [
              queueItem({
                actionType: "inventory.rebag",
                deviceId: state.deviceId,
                entityId: movementId,
                entityType: "inventory_movement",
                label: "Rebagged 1 full bag into 2 half bags",
                payloadJson: {
                  localMovementId: movementId,
                  localProductId: product.id,
                  note: "Demo rebag from full bag to half bags",
                  occurredAt,
                  sourceQuantityUnit: 1,
                  sourceUnitCode: "bag",
                  targetQuantityUnit: 2,
                  targetUnitCode: "half_bag",
                },
              }),
              ...state.syncQueue,
            ],
          };
        }),
      recordDemoSale: () =>
        set((state) => {
          const products = cloneProducts(state.products);
          const product = products[0];
          if (!product || product.stock.half_bag < 1) return state;

          product.stock.half_bag -= 1;
          const createdAt = nowIso();
          const unitPriceMinor = product.pricesMinor.half_bag;
          const sale: MobileSale = {
            createdAt,
            id: createId("sale"),
            paymentMethod: "cash",
            productId: product.id,
            quantity: 1,
            totalMinor: unitPriceMinor,
            unit: "half_bag",
            unitPriceMinor,
          };

          return {
            products,
            sales: [sale, ...state.sales],
            shift: {
              ...state.shift,
              openingInventoryConfirmed: true,
              status: state.shift.status === "not_started" ? "open" : state.shift.status,
            },
            syncQueue: [
              queueItem({
                actionType: "sale.create",
                deviceId: state.deviceId,
                entityId: sale.id,
                entityType: "sale",
                label: `Sold 1 half bag of ${product.name}`,
                payloadJson: {
                  customerName: null,
                  discountMinorUnit: 0,
                  lines: [
                    {
                      localProductId: product.id,
                      localUnitCode: sale.unit,
                      quantityUnit: sale.quantity,
                      unitPriceMinorUnit: sale.unitPriceMinor,
                    },
                  ],
                  localSaleId: sale.id,
                  localShiftId: state.shift.localId ?? null,
                  offlineCreatedAt: sale.createdAt,
                  paymentMethod: sale.paymentMethod,
                  totalMinorUnit: sale.totalMinor,
                },
              }),
              ...state.syncQueue,
            ],
          };
        }),
      resetDemo: () =>
        set((state) => ({
          deviceId: state.deviceId,
          products: initialProducts,
          sales: [],
          shift: initialShift,
          syncQueue: [],
        })),
      submitCloseout: () =>
        set((state) => {
          const closedAt = nowIso();
          const shiftLocalId = state.shift.localId ?? createId("shift");
          const closeoutId = createId("closeout");
          const salesTotalMinor = totalSalesMinor(state.sales);

          return {
            shift: {
              ...state.shift,
              closedAt,
              closeoutSubmitted: true,
              localId: shiftLocalId,
              status: "closed",
            },
            syncQueue: [
              queueItem({
                actionType: "closeout.submit",
                deviceId: state.deviceId,
                entityId: closeoutId,
                entityType: "closeout",
                label: "Closeout submitted for admin review",
                payloadJson: {
                  closedAt,
                  confirmedCashMinorUnit: salesTotalMinor,
                  confirmedTotalMinorUnit: salesTotalMinor,
                  counts: state.products.flatMap((product) =>
                    (Object.keys(product.stock) as UnitCode[]).map((unit) => ({
                      actualQtyUnit: product.stock[unit],
                      expectedQtyUnit: product.stock[unit],
                      localProductId: product.id,
                      localUnitCode: unit,
                    })),
                  ),
                  localCloseoutId: closeoutId,
                  localShiftId: shiftLocalId,
                  note: "Demo closeout queued from mobile",
                },
              }),
              ...state.syncQueue,
            ],
          };
        }),
    }),
    {
      name: "stockshift-mobile-sales-workflow",
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (persistedState) =>
        normalizePersistedWorkflowState(persistedState) as SalesWorkflowState,
    },
  ),
);
