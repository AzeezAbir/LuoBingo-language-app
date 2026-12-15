import { View } from "react-native";
import { useRouter } from "expo-router";
import { useDemoStore } from "@luobingo/shared/store/demoStore";
import { useGrammarStore } from "@luobingo/shared/store/grammarStore";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useHelloQuery } from "@luobingo/shared";

// Import the shared match styles

export default function HomeScreen() {
  const startLesson = useDemoStore((state) => state.startLesson);
  const startGrammarLesson = useGrammarStore((state) => state.startLesson);
  const router = useRouter();
  const { data, isLoading } = useHelloQuery();

  return (
    <>
      <View className="flex-1 justify-center items-center bg-bg-base dark:bg-bg-dark px-6 pt-10">
        {isLoading ? <Text>Loading...</Text> : <Text>{data?.message}</Text>}
        <Button
          variant="default"
          onPress={() => startLesson(router)}
          className="w-full max-w-xs mt-4"
        >
          <Text className="text-lg">DEMO EXERCISE</Text>
        </Button>
      </View>
      <View className="flex-1 justify-center items-center bg-bg-base dark:bg-bg-dark px-6 pb-10">
        <Button
          variant="default"
          onPress={() => startGrammarLesson(router)}
          className="w-full max-w-xs"
        >
          <Text className="text-lg">GRAMMAR EXERCISE</Text>
        </Button>
      </View>
    </>
  );
}

// lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
