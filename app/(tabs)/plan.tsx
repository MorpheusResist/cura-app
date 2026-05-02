import React, { useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useCura } from "../../context/CuraContext";
import { PLANS, UNIVERSAL_PLAN } from "../../data/content";
import * as LucideIcons from "lucide-react-native";
import * as Haptics from "expo-haptics";

export default function ActionPlan() {
  const { diagnosis, completedSteps, toggleStep } = useCura();

  const plan = useMemo(() => {
    if (!diagnosis) return UNIVERSAL_PLAN;
    const planKey = `${diagnosis.type}_${diagnosis.stage}`;
    return PLANS[planKey] || UNIVERSAL_PLAN;
  }, [diagnosis]);

  const handleToggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleStep(id);
  };

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
        <View className="mb-10">
          <Text className="text-3xl font-outfit-bold text-cura-sage mb-2">Action Plan</Text>
          <Text className="text-lg font-outfit text-cura-gray opacity-80 leading-7">
            Focus only on the steps in front of you. One day at a time.
          </Text>
        </View>

        {plan.sections.map((section, sIndex) => (
          <View key={sIndex} className="mb-10">
            <Text className="text-xl font-outfit-bold text-cura-gray mb-6 ml-1">
              {section.title}
            </Text>
            <View className="space-y-4">
              {section.steps.map((step) => (
                <StepCard
                  key={step.id}
                  step={step}
                  isCompleted={completedSteps.includes(step.id)}
                  onToggle={() => handleToggle(step.id)}
                />
              ))}
            </View>
          </View>
        ))}
        
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}

function StepCard({ step, isCompleted, onToggle }: { step: any, isCompleted: boolean, onToggle: () => void }) {
  const IconComponent = (LucideIcons as any)[step.icon] || LucideIcons.Circle;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onToggle}
      className={`p-5 rounded-3xl border ${
        isCompleted ? "bg-white/50 border-cura-soft" : "bg-white border-cura-soft shadow-sm"
      } flex-row items-start mb-4`}
    >
      <View className={`p-3 rounded-2xl mr-4 ${isCompleted ? "bg-cura-soft/50" : "bg-cura-soft/30"}`}>
        <IconComponent size={24} color={isCompleted ? "#A3B899" : "#7D9D85"} />
      </View>
      <View className="flex-1">
        <Text 
          className={`text-base font-outfit leading-6 ${
            isCompleted ? "text-cura-gray opacity-40 line-through" : "text-cura-gray"
          }`}
        >
          {step.text}
        </Text>
      </View>
      <View className={`w-6 h-6 rounded-full border-2 ml-4 mt-1 items-center justify-center ${
        isCompleted ? "bg-cura-sage border-cura-sage" : "border-cura-soft"
      }`}>
        {isCompleted && <LucideIcons.Check size={14} color="white" strokeWidth={3} />}
      </View>
    </TouchableOpacity>
  );
}
