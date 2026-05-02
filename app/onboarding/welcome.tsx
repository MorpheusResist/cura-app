import React from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { Heart } from "lucide-react-native";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <View className="flex-1 px-8 justify-between py-12">
        <View className="items-center mt-20">
          <View className="bg-cura-soft p-4 rounded-full mb-6">
            <Heart size={40} color="#7D9D85" fill="#7D9D85" opacity={0.2} />
          </View>
          <Text className="text-5xl font-outfit-bold text-cura-sage mb-2">Cura</Text>
          <Text className="text-lg font-outfit text-cura-gray text-center">
            You don't have to figure this out alone.
          </Text>
        </View>

        <View>
          <Text className="text-xl font-outfit text-cura-gray text-center mb-10 leading-7">
            A calm companion for the first 72 hours of your journey. We're here to help you navigate what comes next.
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/onboarding/diagnosis")}
            className="bg-cura-sage py-5 rounded-2xl shadow-sm items-center"
          >
            <Text className="text-white font-outfit-medium text-lg">
              Let's figure this out together
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
