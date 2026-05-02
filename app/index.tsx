import { Redirect } from "expo-router";
import { useCura } from "../context/CuraContext";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
  const { diagnosis, isLoading } = useCura();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FDFCFB" }}>
        <ActivityIndicator size="large" color="#7D9D85" />
      </View>
    );
  }

  if (!diagnosis) {
    return <Redirect href="/onboarding/welcome" />;
  }

  return <Redirect href="/(tabs)" />;
}
