import { FloatingBottomSheet } from "@/components/floating-bottom-sheet";
import { SafeArea } from "@/components/safe-area";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useAuthContext } from "@/hooks/use-auth";
import { useColors } from "@/hooks/use-color";
import { View } from "react-native";

export function SignInScreen() {
  const { signInAs } = useAuthContext();
  const colors = useColors();

  return (
    <SafeArea style={{ backgroundColor: colors.background }}>
      <View className="flex-1 justify-between px-6 pb-8 pt-10">
        <View className="gap-8">
          <View className="h-16 w-16 items-center justify-center rounded-md bg-primary">
            <Text className="text-3xl font-black text-primary-foreground">
              S
            </Text>
          </View>
          <View className="gap-3">
            <Text className="text-4xl font-black leading-[44px] text-foreground">
              StockShift
            </Text>
            <Text className="max-w-[320px] text-base leading-6 text-muted-foreground">
              Offline-ready sales, inventory, price history, and closeout tools
              for field teams selling products in flexible units.
            </Text>
          </View>
        </View>

        <View className="rounded-md border border-border bg-card p-4">
          <View className="flex-row items-center gap-3">
            <Icon name="WifiOff" className="size-md text-success" />
            <Text className="flex-1 text-sm leading-5 text-muted-foreground">
              Starter mode uses demo roles. Production mobile auth will replace
              this with signed sessions and sync-safe device registration.
            </Text>
          </View>
        </View>
      </View>

      <FloatingBottomSheet
        accessibilityLabel="Choose mobile role"
        onClose={() => undefined}
        snapPoints={["42%"]}
        title="Choose role"
        visible
      >
        <View className="gap-4 px-5 pb-6 pt-2">
          <Text className="text-center text-sm leading-5 text-muted-foreground">
            Jump into the sales rep workflow or the admin monitoring workspace.
          </Text>
          <Button className="h-12" onPress={() => signInAs("sales_rep")}>
            <Icon
              name="Briefcase"
              className="size-base text-primary-foreground"
            />
            <Text>Continue as Sales Rep</Text>
          </Button>
          <Button
            className="h-12"
            onPress={() => signInAs("admin")}
            variant="outline"
          >
            <Icon name="ShieldCheck" className="size-base text-foreground" />
            <Text>Continue as Admin</Text>
          </Button>
        </View>
      </FloatingBottomSheet>
    </SafeArea>
  );
}
