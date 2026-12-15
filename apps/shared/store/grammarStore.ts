import { create } from "zustand";
import { Platform } from "react-native";

interface GrammarState {
  questions: any[];
  currentIndex: number;
  isLoading: boolean;
  isCorrect: boolean | null;
  isValidating: boolean;

  fetchData: (router: any) => Promise<void>;
  startLesson: (router: any) => void;
  nextQuestion: (router: any) => void;
  setCorrect: (correct: boolean | null) => void;
  setValidating: (validating: boolean) => void;
}

const getApiUrl = (path: string) => {
  if (Platform.OS === "web") {
    return `/api${path}`;
  }
  const baseUrl = process.env.EXPO_PUBLIC_API_URL || "https://mobile-nine-liart.vercel.app";
  return `${baseUrl}/api${path}`;
};

export const useGrammarStore = create<GrammarState>((set, get) => ({
  questions: [],
  currentIndex: 0,
  isLoading: true,
  isCorrect: null,
  isValidating: false,

  fetchData: async (router: any) => {
    try {
      set({ isLoading: true });
      // The pick1 API fetches the 'mcqs' collection
      const response = await fetch(getApiUrl("/pick1"));
      if (!response.ok) throw new Error("Failed to fetch grammar MCQs");
      const data = await response.json();
      
      set({ 
        questions: data,
        currentIndex: 0,
        isLoading: false,
        isCorrect: null,
      });
    } catch (err) {
      console.error(err);
      set({ isLoading: false });
      if (router) router.replace("/");
    }
  },

  startLesson: (router: any) => {
    // Navigate to the Grammar page and fetch data
    router.replace("/Pages/Grammar");
    get().fetchData(router);
  },

  nextQuestion: (router: any) => {
    const nextIdx = get().currentIndex + 1;
    if (nextIdx < get().questions.length) {
      set({ 
        currentIndex: nextIdx,
        isCorrect: null,
      });
    } else {
      // Done with all questions!
      set({ currentIndex: 0, questions: [], isCorrect: null });
      if (router) router.replace("/Pages/Congrats");
    }
  },

  setCorrect: (correct) => set({ isCorrect: correct }),
  setValidating: (validating) => set({ isValidating: validating }),
}));
