import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Diagnosis {
  type: string;
  stage: string;
}

interface CuraContextType {
  diagnosis: Diagnosis | null;
  setDiagnosis: (d: Diagnosis | null) => void;
  completedSteps: string[];
  toggleStep: (stepId: string) => void;
  savedQuestions: string[];
  toggleQuestion: (questionId: string) => void;
  isLoading: boolean;
  resetProgress: () => void;
}

const CuraContext = createContext<CuraContextType | undefined>(undefined);

export const CuraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [diagnosis, setDiagnosisState] = useState<Diagnosis | null>(null);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [savedQuestions, setSavedQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [savedDiagnosis, savedSteps, savedQs] = await Promise.all([
        AsyncStorage.getItem("cura_diagnosis"),
        AsyncStorage.getItem("cura_completed_steps"),
        AsyncStorage.getItem("cura_saved_questions"),
      ]);

      if (savedDiagnosis) setDiagnosisState(JSON.parse(savedDiagnosis));
      if (savedSteps) setCompletedSteps(JSON.parse(savedSteps));
      if (savedQs) setSavedQuestions(JSON.parse(savedQs));
    } catch (e) {
      console.error("Failed to load Cura data", e);
    } finally {
      setIsLoading(false);
    }
  };

  const setDiagnosis = async (d: Diagnosis | null) => {
    setDiagnosisState(d);
    if (d) {
      await AsyncStorage.setItem("cura_diagnosis", JSON.stringify(d));
    } else {
      await AsyncStorage.removeItem("cura_diagnosis");
    }
  };

  const toggleStep = async (stepId: string) => {
    const newSteps = completedSteps.includes(stepId)
      ? completedSteps.filter((id) => id !== stepId)
      : [...completedSteps, stepId];
    setCompletedSteps(newSteps);
    await AsyncStorage.setItem("cura_completed_steps", JSON.stringify(newSteps));
  };

  const toggleQuestion = async (questionId: string) => {
    const newQs = savedQuestions.includes(questionId)
      ? savedQuestions.filter((id) => id !== questionId)
      : [...savedQuestions, questionId];
    setSavedQuestions(newQs);
    await AsyncStorage.setItem("cura_saved_questions", JSON.stringify(newQs));
  };

  const resetProgress = async () => {
    setDiagnosisState(null);
    setCompletedSteps([]);
    setSavedQuestions([]);
    await AsyncStorage.multiRemove([
      "cura_diagnosis",
      "cura_completed_steps",
      "cura_saved_questions",
    ]);
  };

  return (
    <CuraContext.Provider
      value={{
        diagnosis,
        setDiagnosis,
        completedSteps,
        toggleStep,
        savedQuestions,
        toggleQuestion,
        isLoading,
        resetProgress,
      }}
    >
      {children}
    </CuraContext.Provider>
  );
};

export const useCura = () => {
  const context = useContext(CuraContext);
  if (context === undefined) {
    throw new Error("useCura must be used within a CuraProvider");
  }
  return context;
};
