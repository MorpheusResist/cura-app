import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, LayoutAnimation, Platform, UIManager } from "react-native";
import { RIGHTS } from "../../data/content";
import { ChevronDown, ChevronUp, Scale } from "lucide-react-native";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Rights() {
  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
        <View className="mb-10">
          <View className="flex-row items-center mb-2">
            <Scale size={28} color="#7D9D85" className="mr-3" />
            <Text className="text-3xl font-outfit-bold text-cura-sage ml-2">Know Your Rights</Text>
          </View>
          <Text className="text-lg font-outfit text-cura-gray opacity-80 leading-7">
            You are not at the mercy of the system. These are your legal rights as a patient in India.
          </Text>
        </View>

        <View className="mb-20">
          {RIGHTS.map((right) => (
            <RightCard key={right.id} right={right} />
          ))}
        </View>
        
        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}

function RightCard({ right }: { right: any }) {
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={toggle}
      className="bg-white p-6 rounded-3xl border border-cura-soft mb-6 shadow-sm"
    >
      <View className="flex-row justify-between items-center">
        <View className="flex-1 pr-4">
          <Text className="text-xl font-outfit-bold text-cura-gray mb-1">
            {right.title}
          </Text>
          {!expanded && (
            <Text className="text-base font-outfit text-cura-gray opacity-60 leading-6">
              {right.short}
            </Text>
          )}
        </View>
        <View className="bg-cura-soft/30 p-2 rounded-full">
          {expanded ? <ChevronUp size={20} color="#7D9D85" /> : <ChevronDown size={20} color="#7D9D85" />}
        </View>
      </View>

      {expanded && (
        <View className="mt-4 pt-4 border-t border-cura-soft/50">
          <Text className="text-base font-outfit text-cura-gray leading-7">
            {right.full}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
