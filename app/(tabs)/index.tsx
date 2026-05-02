import React, { useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Share } from "react-native";
import { useCura } from "../../context/CuraContext";
import { useRouter } from "expo-router";
import { ClipboardList, MessageCircle, ShieldCheck, Share2, Settings } from "lucide-react-native";
import { MESSAGES, UNIVERSAL_PLAN, PLANS } from "../../data/content";

export default function Dashboard() {
  const { diagnosis, completedSteps, resetProgress } = useCura();
  const router = useRouter();

  const dailyMessage = useMemo(() => {
    const day = new Date().getDay();
    return MESSAGES[day % MESSAGES.length];
  }, []);

  const progress = useMemo(() => {
    if (!diagnosis) return 0;
    const planKey = `${diagnosis.type}_${diagnosis.stage}`;
    const plan = PLANS[planKey] || UNIVERSAL_PLAN;
    const totalSteps = plan.sections.reduce((acc, section) => acc + section.steps.length, 0);
    if (totalSteps === 0) return 0;
    return Math.round((completedSteps.length / totalSteps) * 100);
  }, [diagnosis, completedSteps]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: "If someone you know just received a cancer diagnosis, this app helped me. It's called Cura.",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-cura-cream">
      <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-3xl font-outfit-bold text-cura-sage">Cura</Text>
          </View>
          <TouchableOpacity onPress={() => router.push("/modal")} className="p-2">
            <Settings size={24} color="#5A5A5A" />
          </TouchableOpacity>
        </View>

        {/* Daily Message */}
        <View className="bg-white p-6 rounded-3xl mb-8 border border-cura-soft shadow-sm">
          <Text className="text-xl font-outfit text-cura-gray italic leading-7">
            "{dailyMessage}"
          </Text>
        </View>

        {/* Diagnosis & Progress */}
        <View className="bg-cura-sage/10 p-6 rounded-3xl mb-8 flex-row items-center justify-between">
          <View className="flex-1 mr-4">
            <Text className="text-sm font-outfit-medium text-cura-sage mb-1 uppercase tracking-wider">
              Your Diagnosis
            </Text>
            <Text className="text-xl font-outfit-bold text-cura-gray mb-1">
              {diagnosis?.type}
            </Text>
            <Text className="text-base font-outfit text-cura-gray opacity-70">
              {diagnosis?.stage}
            </Text>
            <TouchableOpacity onPress={() => router.push("/onboarding/diagnosis")} className="mt-4">
              <Text className="text-cura-sage font-outfit-medium">Update diagnosis</Text>
            </TouchableOpacity>
          </View>
          
          <View className="items-center justify-center">
             <View className="w-20 h-20 rounded-full border-4 border-cura-soft items-center justify-center">
                <Text className="text-lg font-outfit-bold text-cura-sage">{progress}%</Text>
             </View>
             <Text className="text-xs font-outfit text-cura-gray mt-2">Progress</Text>
          </View>
        </View>

        {/* Quick Access */}
        <Text className="text-lg font-outfit-bold text-cura-gray mb-4 ml-1">Quick Access</Text>
        <View className="space-y-4 mb-10">
          <QuickAccessCard 
            icon={<ClipboardList color="#7D9D85" size={24} />}
            title="Action Plan"
            subtitle="What to do in the next 7 days"
            onPress={() => router.push("/(tabs)/plan")}
          />
          <QuickAccessCard 
            icon={<MessageCircle color="#7D9D85" size={24} />}
            title="Doctor Questions"
            subtitle="Important things to ask"
            onPress={() => router.push("/(tabs)/questions")}
          />
          <QuickAccessCard 
            icon={<ShieldCheck color="#7D9D85" size={24} />}
            title="Know Your Rights"
            subtitle="Legal protections in India"
            onPress={() => router.push("/(tabs)/rights")}
          />
        </View>

        {/* Share */}
        <TouchableOpacity 
          onPress={handleShare}
          className="bg-white py-6 rounded-3xl border border-cura-soft flex-row items-center justify-center mb-10"
        >
          <Share2 size={20} color="#7D9D85" className="mr-3" />
          <Text className="text-cura-sage font-outfit-medium text-lg ml-2">Share Cura with a friend</Text>
        </TouchableOpacity>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}

function QuickAccessCard({ icon, title, subtitle, onPress }: { icon: any, title: string, subtitle: string, onPress: () => void }) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-white p-5 rounded-3xl border border-cura-soft flex-row items-center shadow-sm"
    >
      <View className="bg-cura-soft/30 p-3 rounded-2xl mr-4">
        {icon}
      </View>
      <View className="flex-1">
        <Text className="text-lg font-outfit-bold text-cura-gray">{title}</Text>
        <Text className="text-sm font-outfit text-cura-gray opacity-60">{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}
