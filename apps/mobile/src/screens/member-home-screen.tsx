import { ProfileHeader } from "@/components/app/profile-header";
import { SectionCard } from "@/components/app/section-card";
import { ServiceTile } from "@/components/app/service-tile";
import { StatCard } from "@/components/app/stat-card";
import { SafeArea } from "@/components/safe-area";
import { Text } from "@/components/ui/text";
import { memberServices } from "@/data/mobile-template";
import { useAuthContext } from "@/hooks/use-auth";
import { useColors } from "@/hooks/use-color";
import { useSyncWorkflowQueue } from "@/hooks/use-sync-workflow-queue";
import {
  getRepStats,
  isSyncPendingStatus,
  useSalesWorkflowStore,
} from "@/lib/sales-workflow-store";
import { useRouter } from "expo-router";
import { ScrollView, View } from "react-native";

export function MemberHomeScreen() {
  const { profile } = useAuthContext();
  const colors = useColors();
  const router = useRouter();
  const products = useSalesWorkflowStore((state) => state.products);
  const sales = useSalesWorkflowStore((state) => state.sales);
  const shift = useSalesWorkflowStore((state) => state.shift);
  const syncQueue = useSalesWorkflowStore((state) => state.syncQueue);
  const clockIn = useSalesWorkflowStore((state) => state.clockIn);
  const rebagDemoStock = useSalesWorkflowStore((state) => state.rebagDemoStock);
  const { isSyncing, syncQueuedRecords } = useSyncWorkflowQueue();
  const memberStats = getRepStats({ products, sales, syncQueue });
  const queuedCount = syncQueue.filter((item) =>
    isSyncPendingStatus(item.status),
  ).length;
  const statusLabel =
    shift.status === "closed"
      ? "Closed"
      : shift.status === "open"
        ? "Clocked in"
        : "Not clocked in";

  if (!profile) return null;

  const handleService = async (
    action: (typeof memberServices)[number]["action"],
  ) => {
    switch (action) {
      case "clockIn":
        clockIn();
        return;
      case "newSale":
        router.push("/(member)/(tabs)/commitments");
        return;
      case "inventory":
        router.push("/(member)/(tabs)/financing");
        return;
      case "closeout":
        router.push("/(member)/(tabs)/shares");
        return;
      case "rebag":
        rebagDemoStock();
        router.push("/(member)/(tabs)/financing");
        return;
      case "sync":
        await syncQueuedRecords();
        return;
    }
  };

  return (
    <SafeArea style={{ backgroundColor: colors.background }}>
      <ScrollView contentContainerClassName="gap-5 px-5 pb-8 pt-4">
        <ProfileHeader profile={profile} />

        <SectionCard icon="Clock3" title="Shift readiness">
          <View className="gap-2">
            <Text className="text-3xl font-black text-foreground">
              {statusLabel}
            </Text>
            <Text className="text-sm leading-5 text-muted-foreground">
              {shift.openingInventoryConfirmed
                ? "Opening inventory is confirmed. Sales can continue offline and sync when the connection returns."
                : "Clock in to confirm opening inventory before the first sale."}
            </Text>
            <Text className="text-xs font-medium text-muted-foreground">
              {queuedCount > 0
                ? isSyncing
                  ? `${queuedCount} offline records syncing`
                  : `${queuedCount} offline records waiting to sync`
                : "Offline queue is clear"}
            </Text>
          </View>
        </SectionCard>

        <View className="flex-row flex-wrap gap-3">
          {memberStats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </View>

        <SectionCard icon="LayoutGrid" title="Sales tools">
          <View className="flex-row flex-wrap justify-between gap-y-4">
            {memberServices.map((item) => (
              <ServiceTile
                key={item.label}
                {...item}
                onPress={() => handleService(item.action)}
              />
            ))}
          </View>
        </SectionCard>
      </ScrollView>
    </SafeArea>
  );
}
