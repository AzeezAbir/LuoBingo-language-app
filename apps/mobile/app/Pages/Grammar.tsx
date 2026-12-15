import { ScrollView, View, Text } from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useGrammarStore } from "@luobingo/shared/store/grammarStore";
import { useMcqStore } from "@luobingo/shared/store/mcqStore";
import McqBoard from "../../components/mcq/McqBoard";
import { Button } from "@/components/ui/button";

export default function Grammar() {
  const grammar = useGrammarStore();
  const mcq = useMcqStore();
  const router = useRouter();

  // Reset MCQ store when the question changes
  useEffect(() => {
    mcq.reset();
  }, [grammar.currentIndex]);

  if (grammar.isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-bg-base dark:bg-bg-dark">
        <Text className="text-xl text-white">Loading Grammar...</Text>
      </View>
    );
  }

  const currentQuestion = grammar.questions[grammar.currentIndex];

  if (!currentQuestion) {
    return (
      <View className="flex-1 justify-center items-center bg-bg-base dark:bg-bg-dark">
        <Text className="text-xl text-white">No questions found!</Text>
        <Button onPress={() => router.replace("/")} className="mt-4"><Text>Go Back</Text></Button>
      </View>
    );
  }

  const handleCheck = () => {
    if (!mcq.selectedCard) return;
    
    grammar.setValidating(true);
    // Determine if correct
    const isRight = mcq.selectedCard.id === currentQuestion.correctAnswer;
    
    setTimeout(() => {
      grammar.setValidating(false);
      grammar.setCorrect(isRight);
    }, 500); // Simulate network delay for nice UX
  };

  const handleNext = () => {
    if (grammar.isCorrect) {
      grammar.nextQuestion(router);
    } else {
      // Try again
      grammar.setCorrect(null);
      mcq.reset();
    }
  };

  return (
    <ScrollView
      className="flex-1 w-full bg-bg-base dark:bg-bg-dark"
      contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >
      <McqBoard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selectedCard={mcq.selectedCard}
        isCorrect={grammar.isCorrect}
        isValidating={grammar.isValidating}
        onSelectCard={(opt) => mcq.setSelectedCard(opt)}
      />

      {/* Floating Action Bar (Like Duolingo) */}
      <View className="absolute bottom-0 left-0 right-0 p-4 border-t-2 border-slate-200 dark:border-slate-800 bg-bg-base dark:bg-bg-dark">
        {grammar.isCorrect === null ? (
          <Button 
            onPress={handleCheck} 
            disabled={!mcq.selectedCard || grammar.isValidating}
            className="w-full max-w-[340px] mx-auto"
          >
            <Text className="text-lg font-bold">{grammar.isValidating ? "CHECKING..." : "CHECK"}</Text>
          </Button>
        ) : (
          <Button 
            onPress={handleNext}
            className={`w-full max-w-[340px] mx-auto ${grammar.isCorrect ? "bg-green-500" : "bg-red-500"}`}
          >
            <Text className="text-lg font-bold text-white">
              {grammar.isCorrect ? "CONTINUE" : "TRY AGAIN"}
            </Text>
          </Button>
        )}
      </View>
    </ScrollView>
  );
}
