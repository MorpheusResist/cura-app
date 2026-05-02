import React from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, ToastAndroid, Platform, Alert } from "react-native";
import { useCura } from "../../context/CuraContext";
import { QUESTIONS } from "../../data/content";
import { Copy, Check, CheckCircle2 } from "lucide-react-native";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";

export default function Questions() {
  const { savedQuestions, toggleQuestion } = useCura();

  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (Platform.OS === 'android') {
      ToastAndroid.show("Copied to clipboard", ToastAndroid.SHORT);
    } else {
      // For iOS, usually a custom toast is better, but for now we'll just use haptics
    }
  };

  const copyAll = async () => {
    const allQs = QUESTIONS.flatMap(cat => 
      [`--- ${cat.category} ---`, ...cat.questions.map(q => `• ${q.text}`)]
    ).join('\n\n');
    
    await Clipboard.setStringAsync(allQs);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Success", "All questions copied to clipboard. You can paste them into your Notes or WhatsApp.");
  };

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
        <View className="mb-10">
          <Text className="text-3xl font-outfit-bold text-cura-sage mb-2">Doctor Questions</Text>
          <Text className="text-lg font-outfit text-cura-gray opacity-80 leading-7">
            At your next appointment, these questions will help you understand your situation and options.
          </Text>
        </View>

        {QUESTIONS.map((category, cIndex) => (
          <View key={cIndex} className="mb-10">
            <Text className="text-xl font-outfit-bold text-cura-gray mb-6 ml-1">
              {category.category}
            </Text>
            <View className="space-y-4">
              {category.questions.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  isSaved={savedQuestions.includes(q.id)}
                  onToggle={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    toggleQuestion(q.id);
                  }}
                  onCopy={() => copyToClipboard(q.text)}
                />
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity 
          onPress={copyAll}
          className="bg-cura-sage py-6 rounded-3xl items-center mb-20 shadow-md"
        >
          <Text className="text-white font-outfit-bold text-lg">Download All Questions</Text>
          <Text className="text-white opacity-80 text-sm font-outfit mt-1">Copies all questions to clipboard</Text>
        </TouchableOpacity>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}

function QuestionCard({ question, isSaved, onToggle, onCopy }: { question: any, isSaved: boolean, onToggle: () => void, onCopy: () => void }) {
  return (
    <View 
      className={`p-5 rounded-3xl border bg-white border-cura-soft shadow-sm mb-4`}
    >
      <Text className="text-base font-outfit text-cura-gray leading-6 mb-6">
        {question.text}
      </Text>
      
      <View className="flex-row border-t border-cura-soft/50 pt-4 justify-between items-center">
        <TouchableOpacity 
          onPress={onToggle}
          className="flex-row items-center"
        >
          <View className={`w-6 h-6 rounded-md border-2 items-center justify-center mr-2 ${
            isSaved ? "bg-cura-sage border-cura-sage" : "border-cura-soft"
          }`}>
            {isSaved && <Check size={14} color="white" strokeWidth={3} />}
          </View>
          <Text className={`font-outfit-medium ${isSaved ? "text-cura-sage" : "text-cura-gray opacity-60"}`}>
            {isSaved ? "Prioritized" : "Prioritize"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={onCopy}
          className="bg-cura-soft/30 px-4 py-2 rounded-xl flex-row items-center"
        >
          <Copy size={16} color="#7D9D85" />
          <Text className="text-cura-sage font-outfit-medium ml-2 text-sm">Copy</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
