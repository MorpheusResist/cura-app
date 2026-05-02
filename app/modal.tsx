import { View, Text, TouchableOpacity, SafeAreaView, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useCura } from "../context/CuraContext";
import { Trash2, Info, ChevronLeft, Heart } from "lucide-react-native";

export default function SettingsModal() {
  const router = useRouter();
  const { resetProgress } = useCura();

  const handleReset = () => {
    Alert.alert(
      "Reset Progress",
      "This will clear your diagnosis and all completed steps. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset Everything", 
          style: "destructive",
          onPress: async () => {
            await resetProgress();
            router.replace("/onboarding/welcome");
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <View className="flex-row items-center px-6 py-4 border-b border-cura-soft">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <ChevronLeft size={24} color="#5A5A5A" />
        </TouchableOpacity>
        <Text className="text-xl font-outfit-bold text-cura-gray ml-2">Settings</Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-8">
        <View className="mb-10 items-center">
          <View className="bg-cura-soft/50 p-6 rounded-full mb-4">
            <Heart size={40} color="#7D9D85" fill="#7D9D85" opacity={0.2} />
          </View>
          <Text className="text-2xl font-outfit-bold text-cura-sage">Cura</Text>
          <Text className="text-sm font-outfit text-cura-gray opacity-60">Version 1.0.0</Text>
        </View>

        <View className="space-y-6">
          <View className="bg-white p-6 rounded-3xl border border-cura-soft shadow-sm mb-6">
            <View className="flex-row items-center mb-3">
              <Info size={20} color="#7D9D85" />
              <Text className="text-lg font-outfit-bold text-cura-gray ml-2">About Cura</Text>
            </View>
            <Text className="text-base font-outfit text-cura-gray leading-6">
              Cura is a post-diagnosis companion for families in India. We aim to be the "friend inside the system" when you need it most.
            </Text>
          </View>

          <View className="bg-white p-6 rounded-3xl border border-cura-soft shadow-sm mb-6">
            <View className="flex-row items-center mb-3">
              <Info size={20} color="#7D9D85" />
              <Text className="text-lg font-outfit-bold text-cura-gray ml-2">Medical Disclaimer</Text>
            </View>
            <Text className="text-sm font-outfit text-cura-gray opacity-70 leading-5">
              This app is for informational purposes only and does not replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider.
            </Text>
          </View>

          <TouchableOpacity 
            onPress={handleReset}
            className="bg-white p-6 rounded-3xl border border-red-100 flex-row items-center justify-between shadow-sm"
          >
            <View className="flex-row items-center">
              <Trash2 size={20} color="#ef4444" />
              <Text className="text-lg font-outfit-medium text-red-500 ml-3">Reset All Progress</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View className="mt-10 items-center mb-10">
          <Text className="text-sm font-outfit text-cura-gray opacity-40">Made with care for Indian families</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
