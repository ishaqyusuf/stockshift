import { SectionCard } from "@/components/app/section-card";
import { SafeArea } from "@/components/safe-area";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { detailSections } from "@/data/mobile-template";
import { useColors } from "@/hooks/use-color";
import {
  formatMoney,
  formatUnit,
  isSyncPendingStatus,
  stockSummary,
  totalBaseStock,
  totalSalesMinor,
  useSalesWorkflowStore,
} from "@/lib/sales-workflow-store";
import { ScrollView, View } from "react-native";

type DetailKey = keyof typeof detailSections;

function StateRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between gap-3 rounded-md bg-secondary px-3 py-2">
      <Text className="text-sm text-muted-foreground">{label}</Text>
      <Text className="text-sm font-semibold text-foreground">{value}</Text>
    </View>
  );
}

export function DetailListScreen({ detailKey }: { detailKey: DetailKey }) {
  const colors = useColors();
  const section = detailSections[detailKey];
  const products = useSalesWorkflowStore((state) => state.products);
  const sales = useSalesWorkflowStore((state) => state.sales);
  const shift = useSalesWorkflowStore((state) => state.shift);
  const syncQueue = useSalesWorkflowStore((state) => state.syncQueue);
  const confirmOpeningInventory = useSalesWorkflowStore(
    (state) => state.confirmOpeningInventory,
  );
  const recordDemoSale = useSalesWorkflowStore((state) => state.recordDemoSale);
  const rebagDemoStock = useSalesWorkflowStore((state) => state.rebagDemoStock);
  const resetDemo = useSalesWorkflowStore((state) => state.resetDemo);
  const submitCloseout = useSalesWorkflowStore((state) => state.submitCloseout);
  const queuedCount = syncQueue.filter((item) =>
    isSyncPendingStatus(item.status),
  ).length;
  const latestSale = sales[0];
  const latestProduct = products.find(
    (product) => product.id === latestSale?.productId,
  );

  return (
    <SafeArea style={{ backgroundColor: colors.background }}>
      <ScrollView contentContainerClassName="gap-5 px-5 pb-8 pt-5">
        <View className="gap-2">
          <Text className="text-3xl font-black text-foreground">
            {section.title}
          </Text>
          <Text className="text-base leading-6 text-muted-foreground">
            {section.subtitle}
          </Text>
        </View>

        <SectionCard icon="ClipboardList" title="Starter workflow">
          <View className="gap-3">
            {section.rows.map((row) => (
              <View className="flex-row items-center gap-3" key={row}>
                <View className="h-8 w-8 items-center justify-center rounded-md bg-secondary">
                  <Icon name="Check" className="size-sm text-success" />
                </View>
                <Text className="flex-1 text-sm text-foreground">{row}</Text>
              </View>
            ))}
          </View>
        </SectionCard>

        {detailKey === "commitments" && (
          <SectionCard icon="ShoppingCart" title="Local sale demo">
            <View className="gap-3">
              <StateRow label="Product" value={products[0]?.name ?? "No product"} />
              <StateRow label="Unit" value="Half bag" />
              <StateRow
                label="Price"
                value={formatMoney(products[0]?.pricesMinor.half_bag ?? 0)}
              />
              <StateRow label="Sales recorded" value={String(sales.length)} />
              {latestSale && latestProduct && (
                <Text className="text-xs leading-5 text-muted-foreground">
                  Latest: sold {latestSale.quantity}{" "}
                  {formatUnit(latestSale.unit)} of {latestProduct.name} for{" "}
                  {formatMoney(latestSale.totalMinor)}.
                </Text>
              )}
              <Button className="h-12" onPress={recordDemoSale}>
                <Icon
                  name="ShoppingCart"
                  className="size-base text-primary-foreground"
                />
                <Text>Record half-bag sale</Text>
              </Button>
            </View>
          </SectionCard>
        )}

        {detailKey === "financing" && (
          <SectionCard icon="Boxes" title="Local inventory">
            <View className="gap-3">
              <StateRow
                label="Opening count"
                value={shift.openingInventoryConfirmed ? "Confirmed" : "Pending"}
              />
              <StateRow
                label="Bag equivalent"
                value={`${totalBaseStock(products).toFixed(2)} bags`}
              />
              {products.map((product) => (
                <StateRow
                  key={product.id}
                  label={product.name}
                  value={stockSummary(product)}
                />
              ))}
              <View className="gap-2 sm:flex-row">
                <Button className="h-12" onPress={confirmOpeningInventory}>
                  <Icon
                    name="ClipboardCheck"
                    className="size-base text-primary-foreground"
                  />
                  <Text>Confirm opening</Text>
                </Button>
                <Button className="h-12" onPress={rebagDemoStock} variant="outline">
                  <Icon name="PackageOpen" className="size-base text-foreground" />
                  <Text>Rebag 1 full bag</Text>
                </Button>
              </View>
            </View>
          </SectionCard>
        )}

        {detailKey === "shares" && (
          <SectionCard icon="ClipboardCheck" title="Local closeout">
            <View className="gap-3">
              <StateRow label="Shift status" value={shift.status} />
              <StateRow label="Sales total" value={formatMoney(totalSalesMinor(sales))} />
              <StateRow label="Queued records" value={String(queuedCount)} />
              <StateRow
                label="Closeout"
                value={shift.closeoutSubmitted ? "Submitted" : "Not submitted"}
              />
              <Button className="h-12" onPress={submitCloseout}>
                <Icon
                  name="ClipboardCheck"
                  className="size-base text-primary-foreground"
                />
                <Text>Submit closeout</Text>
              </Button>
              <Button className="h-12" onPress={resetDemo} variant="outline">
                <Icon name="RotateCcw" className="size-base text-foreground" />
                <Text>Reset demo state</Text>
              </Button>
            </View>
          </SectionCard>
        )}
      </ScrollView>
    </SafeArea>
  );
}
