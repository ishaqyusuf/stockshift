import { getDbClient, type Prisma } from "@stockshift/db";
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { ApiContext } from "../context";
import {
  clockInSchema,
  confirmOpeningInventorySchema,
  createProductSchema,
  createSaleSchema,
  listSyncItemsSchema,
  onboardingSchema,
  queueSyncItemSchema,
  rebagSchema,
  recordDeliverySchema,
  resolveSyncConflictSchema,
  submitCloseoutSchema,
  updateSyncItemStatusSchema,
} from "../schemas";

const t = initTRPC.context<ApiContext>().create({
  transformer: superjson,
});

const db = getDbClient();

const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
  return next({ ctx });
});

const businessProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (!ctx.business) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Business onboarding is required.",
    });
  }

  return next({ ctx: { ...ctx, business: ctx.business } });
});

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || `business-${crypto.randomUUID().slice(0, 8)}`
  );
}

function requireBusinessRole(
  ctx: ApiContext & { business: NonNullable<ApiContext["business"]> },
  roles: Array<NonNullable<ApiContext["business"]>["role"]>,
) {
  if (!roles.includes(ctx.business.role)) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "You do not have permission for this action.",
    });
  }
}

async function getUnitForBusiness(businessId: string, unitId: string) {
  const unit = await db.productUnit.findFirst({
    include: { product: true },
    where: { id: unitId, product: { businessId } },
  });

  if (!unit) {
    throw new TRPCError({ code: "NOT_FOUND", message: "Unit not found." });
  }

  return unit;
}

function toBaseQuantity(quantityUnit: number, conversionToBaseUnit: unknown) {
  return quantityUnit * Number(conversionToBaseUnit);
}

function toInputJsonValue(value: unknown): Prisma.InputJsonValue {
  try {
    const jsonValue = JSON.parse(JSON.stringify(value));
    if (jsonValue === undefined) {
      throw new Error("Sync payload is required.");
    }

    return jsonValue as Prisma.InputJsonValue;
  } catch {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Sync payload must be JSON serializable.",
    });
  }
}

async function nextReceiptNumber(businessId: string) {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const count = await db.sale.count({ where: { businessId } });
  return `SS-${datePart}-${String(count + 1).padStart(5, "0")}`;
}

const businessRouter = t.router({
  current: businessProcedure.query(({ ctx }) => {
    return db.business.findUnique({
      include: { memberships: true },
      where: { id: ctx.business.id },
    });
  }),
  list: protectedProcedure.query(({ ctx }) => {
    return db.businessMembership.findMany({
      include: { business: true },
      orderBy: { createdAt: "asc" },
      where: { isActive: true, userId: ctx.user!.id },
    });
  }),
  onboard: protectedProcedure
    .input(onboardingSchema)
    .mutation(async ({ ctx, input }) => {
      const existingMembership = await db.businessMembership.findFirst({
        include: { business: true },
        orderBy: { createdAt: "asc" },
        where: { userId: ctx.user!.id },
      });

      if (existingMembership) {
        return db.business.update({
          data: {
            currencyCode: input.currencyCode,
            name: input.businessName,
            timezone: input.timezone,
            type: input.businessType,
          },
          where: { id: existingMembership.businessId },
        });
      }

      const slug = `${slugify(input.businessName)}-${crypto.randomUUID().slice(0, 6)}`;

      return db.$transaction(async (tx) => {
        const business = await tx.business.create({
          data: {
            currencyCode: input.currencyCode,
            name: input.businessName,
            slug,
            timezone: input.timezone,
            type: input.businessType,
          },
        });

        await tx.businessMembership.create({
          data: {
            businessId: business.id,
            role: "owner",
            userId: ctx.user!.id,
          },
        });

        return business;
      });
    }),
});

const productsRouter = t.router({
  list: businessProcedure.query(({ ctx }) => {
    return db.product.findMany({
      include: {
        prices: { orderBy: { effectiveAt: "desc" }, take: 10 },
        units: { orderBy: { sortOrder: "asc" } },
      },
      orderBy: { createdAt: "desc" },
      where: { businessId: ctx.business.id },
    });
  }),
  create: businessProcedure
    .input(createProductSchema)
    .mutation(async ({ ctx, input }) => {
      requireBusinessRole(ctx, ["owner", "admin", "manager"]);

      return db.$transaction(async (tx) => {
        const product = await tx.product.create({
          data: {
            businessId: ctx.business.id,
            lowStockBaseQty: input.lowStockBaseQty,
            name: input.name,
            sku: input.sku || null,
          },
        });

        for (const unitInput of input.units) {
          const unit = await tx.productUnit.create({
            data: {
              conversionToBaseUnit: unitInput.conversionToBaseUnit,
              isSellable: unitInput.isSellable,
              kind: unitInput.kind,
              name: unitInput.name,
              productId: product.id,
              shortName: unitInput.shortName,
              sortOrder: unitInput.sortOrder,
            },
          });

          if (unitInput.priceMinorUnit !== undefined) {
            await tx.productPrice.create({
              data: {
                changedByUserId: ctx.user!.id,
                currencyCode: "NGN",
                priceMinorUnit: unitInput.priceMinorUnit,
                productId: product.id,
                unitId: unit.id,
              },
            });
          }
        }

        return tx.product.findUniqueOrThrow({
          include: { prices: true, units: true },
          where: { id: product.id },
        });
      });
    }),
});

const inventoryRouter = t.router({
  movements: businessProcedure.query(({ ctx }) => {
    return db.inventoryMovement.findMany({
      include: { product: true, unit: true },
      orderBy: { occurredAt: "desc" },
      take: 100,
      where: { businessId: ctx.business.id },
    });
  }),
  recordDelivery: businessProcedure
    .input(recordDeliverySchema)
    .mutation(async ({ ctx, input }) => {
      requireBusinessRole(ctx, ["owner", "admin", "manager"]);
      const unit = await getUnitForBusiness(ctx.business.id, input.unitId);

      return db.inventoryMovement.create({
        data: {
          businessId: ctx.business.id,
          createdByUserId: ctx.user!.id,
          note: input.note || null,
          productId: input.productId,
          quantityBase: toBaseQuantity(
            input.quantityUnit,
            unit.conversionToBaseUnit,
          ),
          quantityUnit: input.quantityUnit,
          sourceLabel: input.sourceLabel || null,
          type: "delivery",
          unitId: input.unitId,
        },
      });
    }),
  rebag: businessProcedure
    .input(rebagSchema)
    .mutation(async ({ ctx, input }) => {
      requireBusinessRole(ctx, ["owner", "admin", "manager"]);
      const sourceUnit = await getUnitForBusiness(
        ctx.business.id,
        input.sourceUnitId,
      );
      const targetUnit = await getUnitForBusiness(
        ctx.business.id,
        input.targetUnitId,
      );
      const referenceId = crypto.randomUUID();

      return db.$transaction(async (tx) => {
        const outMovement = await tx.inventoryMovement.create({
          data: {
            businessId: ctx.business.id,
            createdByUserId: ctx.user!.id,
            note: input.note || null,
            productId: input.productId,
            quantityBase: -toBaseQuantity(
              input.sourceQuantityUnit,
              sourceUnit.conversionToBaseUnit,
            ),
            quantityUnit: -input.sourceQuantityUnit,
            referenceId,
            referenceType: "rebag",
            type: "rebag_out",
            unitId: input.sourceUnitId,
          },
        });
        const inMovement = await tx.inventoryMovement.create({
          data: {
            businessId: ctx.business.id,
            createdByUserId: ctx.user!.id,
            note: input.note || null,
            productId: input.productId,
            quantityBase: toBaseQuantity(
              input.targetQuantityUnit,
              targetUnit.conversionToBaseUnit,
            ),
            quantityUnit: input.targetQuantityUnit,
            referenceId,
            referenceType: "rebag",
            type: "rebag_in",
            unitId: input.targetUnitId,
          },
        });

        return { inMovement, outMovement };
      });
    }),
});

const shiftsRouter = t.router({
  current: businessProcedure.query(({ ctx }) => {
    return db.shift.findFirst({
      orderBy: { clockedInAt: "desc" },
      where: {
        businessId: ctx.business.id,
        salesRepUserId: ctx.user!.id,
        status: {
          in: ["clocked_in", "opening_pending", "active", "closeout_due"],
        },
      },
    });
  }),
  clockIn: businessProcedure.input(clockInSchema).mutation(({ ctx, input }) => {
    return db.shift.create({
      data: {
        businessId: ctx.business.id,
        deviceId: input.deviceId || null,
        openingNote: input.openingNote || null,
        salesRepUserId: ctx.user!.id,
        status: "opening_pending",
      },
    });
  }),
  confirmOpeningInventory: businessProcedure
    .input(confirmOpeningInventorySchema)
    .mutation(async ({ ctx, input }) => {
      const shift = await db.shift.findFirstOrThrow({
        where: { businessId: ctx.business.id, id: input.shiftId },
      });

      return db.$transaction(async (tx) => {
        await tx.shiftInventoryCount.deleteMany({
          where: { shiftId: shift.id },
        });
        await tx.shiftInventoryCount.createMany({
          data: input.counts.map((count) => ({
            actualQtyUnit: count.actualQtyUnit,
            expectedQtyUnit: count.expectedQtyUnit,
            note: count.note || null,
            productId: count.productId,
            shiftId: shift.id,
            unitId: count.unitId,
            varianceQtyUnit: count.actualQtyUnit - count.expectedQtyUnit,
          })),
        });

        return tx.shift.update({
          data: { openingConfirmedAt: new Date(), status: "active" },
          where: { id: shift.id },
        });
      });
    }),
});

const salesRouter = t.router({
  today: businessProcedure.query(({ ctx }) => {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    return db.sale.findMany({
      include: {
        lines: { include: { product: true, unit: true } },
        payments: true,
      },
      orderBy: { soldAt: "desc" },
      where: { businessId: ctx.business.id, soldAt: { gte: start } },
    });
  }),
  create: businessProcedure
    .input(createSaleSchema)
    .mutation(async ({ ctx, input }) => {
      const receiptNumber = await nextReceiptNumber(ctx.business.id);

      return db.$transaction(async (tx) => {
        const preparedLines = await Promise.all(
          input.lines.map(async (line) => {
            const unit = await tx.productUnit.findFirstOrThrow({
              where: {
                id: line.unitId,
                product: { businessId: ctx.business.id },
              },
            });
            const latestPrice = line.unitPriceMinorUnit
              ? null
              : await tx.productPrice.findFirst({
                  orderBy: { effectiveAt: "desc" },
                  where: { productId: line.productId, unitId: line.unitId },
                });
            const unitPriceMinorUnit =
              line.unitPriceMinorUnit ?? latestPrice?.priceMinorUnit ?? 0;
            const lineTotalMinorUnit = Math.round(
              line.quantityUnit * unitPriceMinorUnit,
            );

            return {
              lineTotalMinorUnit,
              productId: line.productId,
              quantityBase: toBaseQuantity(
                line.quantityUnit,
                unit.conversionToBaseUnit,
              ),
              quantityUnit: line.quantityUnit,
              unitId: line.unitId,
              unitPriceMinorUnit,
            };
          }),
        );
        const subtotalMinorUnit = preparedLines.reduce(
          (sum, line) => sum + line.lineTotalMinorUnit,
          0,
        );
        const totalMinorUnit = Math.max(
          0,
          subtotalMinorUnit - input.discountMinorUnit,
        );
        const sale = await tx.sale.create({
          data: {
            businessId: ctx.business.id,
            customerName: input.customerName || null,
            customerPhone: input.customerPhone || null,
            discountMinorUnit: input.discountMinorUnit,
            lines: { create: preparedLines },
            note: input.note || null,
            offlineCreatedAt: input.offlineCreatedAt,
            paymentMethod: input.paymentMethod,
            payments: {
              create: {
                amountMinorUnit: totalMinorUnit,
                method: input.paymentMethod,
              },
            },
            receiptNumber,
            salesRepUserId: ctx.user!.id,
            shiftId: input.shiftId || null,
            subtotalMinorUnit,
            totalMinorUnit,
          },
          include: { lines: true, payments: true },
        });

        for (const line of sale.lines) {
          await tx.inventoryMovement.create({
            data: {
              businessId: ctx.business.id,
              createdByUserId: ctx.user!.id,
              productId: line.productId,
              quantityBase: -Number(line.quantityBase),
              quantityUnit: -Number(line.quantityUnit),
              saleLineId: line.id,
              shiftId: input.shiftId || null,
              type: "sale",
              unitId: line.unitId,
            },
          });
        }

        return sale;
      });
    }),
});

const closeoutsRouter = t.router({
  submit: businessProcedure
    .input(submitCloseoutSchema)
    .mutation(async ({ ctx, input }) => {
      const shift = await db.shift.findFirstOrThrow({
        where: { businessId: ctx.business.id, id: input.shiftId },
      });
      const sales = await db.sale.aggregate({
        _sum: { totalMinorUnit: true },
        where: {
          businessId: ctx.business.id,
          shiftId: shift.id,
          status: "completed",
        },
      });
      const expectedTotalMinorUnit = sales._sum.totalMinorUnit ?? 0;

      return db.$transaction(async (tx) => {
        const closeout = await tx.closeout.upsert({
          create: {
            businessId: ctx.business.id,
            confirmedCashMinorUnit: input.confirmedCashMinorUnit,
            confirmedTotalMinorUnit: input.confirmedTotalMinorUnit,
            expectedCashMinorUnit: expectedTotalMinorUnit,
            expectedTotalMinorUnit,
            note: input.note || null,
            shiftId: shift.id,
            status: "submitted",
            submittedAt: new Date(),
            varianceMinorUnit:
              input.confirmedTotalMinorUnit - expectedTotalMinorUnit,
          },
          update: {
            confirmedCashMinorUnit: input.confirmedCashMinorUnit,
            confirmedTotalMinorUnit: input.confirmedTotalMinorUnit,
            expectedCashMinorUnit: expectedTotalMinorUnit,
            expectedTotalMinorUnit,
            note: input.note || null,
            status: "submitted",
            submittedAt: new Date(),
            varianceMinorUnit:
              input.confirmedTotalMinorUnit - expectedTotalMinorUnit,
          },
          where: { shiftId: shift.id },
        });

        await tx.closeoutInventoryCount.deleteMany({
          where: { closeoutId: closeout.id },
        });
        if (input.counts.length > 0) {
          await tx.closeoutInventoryCount.createMany({
            data: input.counts.map((count) => ({
              actualQtyUnit: count.actualQtyUnit,
              closeoutId: closeout.id,
              expectedQtyUnit: count.expectedQtyUnit,
              note: count.note || null,
              productId: count.productId,
              unitId: count.unitId,
              varianceQtyUnit: count.actualQtyUnit - count.expectedQtyUnit,
            })),
          });
        }

        await tx.shift.update({
          data: { clockedOutAt: new Date(), status: "closed" },
          where: { id: shift.id },
        });

        return closeout;
      });
    }),
});

const syncRouter = t.router({
  list: businessProcedure.input(listSyncItemsSchema).query(({ ctx, input }) => {
    const where: Prisma.SyncQueueItemWhereInput = {
      businessId: ctx.business.id,
    };

    if (ctx.business.role === "sales_rep") {
      where.userId = ctx.user!.id;
    }

    if (input?.conflictStatus) {
      where.conflictStatus = input.conflictStatus;
    }

    if (input?.deviceId) {
      where.deviceId = input.deviceId;
    }

    if (input?.status) {
      where.status = input.status;
    }

    return db.syncQueueItem.findMany({
      orderBy: { queuedAt: "desc" },
      take: input?.limit ?? 100,
      where,
    });
  }),
  queue: businessProcedure
    .input(queueSyncItemSchema)
    .mutation(({ ctx, input }) => {
      const payloadJson = toInputJsonValue(input.payloadJson);

      return db.syncQueueItem.upsert({
        create: {
          actionType: input.actionType,
          businessId: ctx.business.id,
          deviceId: input.deviceId || null,
          entityId: input.entityId || null,
          entityType: input.entityType,
          idempotencyKey: input.idempotencyKey,
          payloadJson,
          userId: ctx.user!.id,
        },
        update: {
          payloadJson,
        },
        where: { idempotencyKey: input.idempotencyKey },
      });
    }),
  updateStatus: businessProcedure
    .input(updateSyncItemStatusSchema)
    .mutation(async ({ ctx, input }) => {
      const item = await db.syncQueueItem.findFirst({
        where: {
          businessId: ctx.business.id,
          idempotencyKey: input.idempotencyKey,
        },
      });

      if (!item) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Sync item not found.",
        });
      }

      if (
        ctx.business.role === "sales_rep" &&
        (!item.userId || item.userId !== ctx.user!.id)
      ) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: "You can only update sync items created by your account.",
        });
      }

      const isSynced = input.status === "synced";
      const isConflict = input.status === "conflict";

      return db.syncQueueItem.update({
        data: {
          conflictStatus: isConflict
            ? (input.conflictStatus ?? "pending_admin_review")
            : (input.conflictStatus ?? "none"),
          errorMessage: input.errorMessage || null,
          lastAttemptAt: new Date(),
          status: input.status,
          syncedAt: isSynced ? new Date() : null,
        },
        where: { id: item.id },
      });
    }),
  resolveConflict: businessProcedure
    .input(resolveSyncConflictSchema)
    .mutation(async ({ ctx, input }) => {
      requireBusinessRole(ctx, ["owner", "admin", "manager"]);

      const item = await db.syncQueueItem.findFirst({
        where: {
          businessId: ctx.business.id,
          idempotencyKey: input.idempotencyKey,
          status: "conflict",
        },
      });

      if (!item) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Conflicted sync item not found.",
        });
      }

      return db.syncQueueItem.update({
        data: {
          conflictStatus: input.resolution,
          errorMessage: input.note || null,
          lastAttemptAt: new Date(),
          status: input.status,
          syncedAt: input.status === "synced" ? new Date() : null,
        },
        where: { id: item.id },
      });
    }),
});

export const appRouter = t.router({
  business: businessRouter,
  closeouts: closeoutsRouter,
  health: t.procedure.query(() => ({ ok: true, service: "stockshift-api" })),
  inventory: inventoryRouter,
  products: productsRouter,
  sales: salesRouter,
  shifts: shiftsRouter,
  sync: syncRouter,
});

export type AppRouter = typeof appRouter;
