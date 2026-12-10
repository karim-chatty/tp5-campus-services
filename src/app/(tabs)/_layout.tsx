import { Tabs } from "expo-router";

export default function OngletsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{ title: "Accueil" }}
      />
      <Tabs.Screen
        name="activites"
        options={{ title: "Activités" }}
      />
      <Tabs.Screen
        name="infos"
        options={{ title: "Infos" }}
      />
    </Tabs>
  );
}
