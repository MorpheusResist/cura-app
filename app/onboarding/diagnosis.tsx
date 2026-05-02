import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { useCura } from "../../context/CuraContext";
import { Info } from "lucide-react-native";

const CANCER_TYPES = [
  "Breast Cancer",
  "Lung Cancer",
  "Blood Cancer (Leukemia/Lymphoma)",
  "Liver Cancer",
  "Stomach Cancer",
  "Cervical Cancer",
  "Brain Cancer",
  "Prostate Cancer",
  "Other/Not Sure Yet",
];

const STAGES = ["Stage 1", "Stage 2", "Stage 3", "Stage 4", "Not told yet / Not sure"];

export default function DiagnosisScreen() {
  const router = useRouter();
  const { setDiagnosis } = useCura();
  const [type, setType] = useState(CANCER_TYPES[0]);
  const [stage, setStage] = useState(STAGES[0]);

  const handleNext = async () => {
    await setDiagnosis({ type, stage });
    router.replace("/(tabs)");
  };

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-8 py-10">
        <View className="mb-10">
          <Text className="text-3xl font-outfit-bold text-cura-sage mb-2">
            Tell us what the doctor said
          </Text>
          <Text className="text-lg font-outfit text-cura-gray opacity-80">
            There are no wrong answers here. Just tell us what you know.
          </Text>
        </View>

        <View className="space-y-8">
          <View>
            <Text className="text-base font-outfit-medium text-cura-gray mb-2 ml-1">
              Cancer Type
            </Text>
            <View className="bg-white rounded-2xl border border-cura-soft overflow-hidden">
              <Picker
                selectedValue={type}
                onValueChange={(itemValue) => setType(itemValue)}
                style={{ height: 150 }}
              >
                {CANCER_TYPES.map((t) => (
                  <Picker.Item key={t} label={t} value={t} />
                ))}
              </Picker>
            </View>
          </View>

          <View className="mt-6">
            <Text className="text-base font-outfit-medium text-cura-gray mb-2 ml-1">
              Stage
            </Text>
            <View className="bg-white rounded-2xl border border-cura-soft overflow-hidden">
              <Picker
                selectedValue={stage}
                onValueChange={(itemValue) => setStage(itemValue)}
                style={{ height: 150 }}
              >
                {STAGES.map((s) => (
                  <Picker.Item key={s} label={s} value={s} />
                ))}
              </Picker>
            </View>
          </View>
        </View>

        <View className="mt-12">
          <View className="flex-row items-center bg-cura-soft/30 p-4 rounded-xl mb-8">
            <Info size={20} color="#7D9D85" />
            <Text className="text-sm font-outfit text-cura-gray ml-3 flex-1">
              This information stays on your phone. Nothing is shared anywhere.
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleNext}
            className="bg-cura-sage py-5 rounded-2xl shadow-sm items-center"
          >
            <Text className="text-white font-outfit-medium text-lg">
              Show me what to do next
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
