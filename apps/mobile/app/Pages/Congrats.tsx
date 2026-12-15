import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { Button } from "@/components/ui/button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CongratsPage() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 justify-center items-center px-6 bg-bg-base dark:bg-bg-dark">
      <View className="flex-1 justify-center items-center w-full">
        <Text className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2 text-center">
          Congratulations!
        </Text>
        <Text className="text-lg text-slate-600 dark:text-slate-300 text-center mb-8">
          You completed all the demo exercises!
        </Text>
        <Button
          variant="primary"
          className="w-[90%] min-h-[52px]"
          onPress={() => router.replace("/")}
        >
          <Text className="text-background font-bold text-center">
            CONTINUE
          </Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
