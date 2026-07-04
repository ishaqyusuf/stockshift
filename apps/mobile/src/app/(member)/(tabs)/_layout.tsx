import { Icon } from "@/components/ui/icon";
import { useColors } from "@/hooks/use-color";
import { Tabs } from "expo-router";

export default function MemberTabsLayout() {
  const colors = useColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.foreground,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Today",
          tabBarIcon: ({ color }) => (
            <Icon color={color} name="Home" className="size-base" />
          ),
        }}
      />
      <Tabs.Screen
        name="commitments"
        options={{
          title: "Sell",
          tabBarIcon: ({ color }) => (
            <Icon color={color} name="ShoppingCart" className="size-base" />
          ),
        }}
      />
      <Tabs.Screen
        name="financing"
        options={{
          title: "Inventory",
          tabBarIcon: ({ color }) => (
            <Icon color={color} name="Boxes" className="size-base" />
          ),
        }}
      />
      <Tabs.Screen
        name="shares"
        options={{
          title: "Closeout",
          tabBarIcon: ({ color }) => (
            <Icon color={color} name="ClipboardCheck" className="size-base" />
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "More",
          tabBarIcon: ({ color }) => (
            <Icon color={color} name="Menu" className="size-base" />
          ),
        }}
      />
    </Tabs>
  );
}
