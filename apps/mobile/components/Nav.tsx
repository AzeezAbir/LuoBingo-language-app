import { useColorScheme } from "nativewind";
import { View, Text, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { SettingsIcon } from "lucide-react-native";

export default function Nav() {
  const { colorScheme } = useColorScheme();

  // Use explicit hex colors because lucide-react-native requires the 'color' prop
  const iconColor = colorScheme === "dark" ? "#dddd" : "#182035"; // #182035 is roughly text-sea-ink

  return (
    <View className="flex-row items-center justify-around bg-bg-base dark:bg-card-dark p-5 border-t-4 border-slate-200 dark:border-slate-500">
      <Link href="/" asChild>
        <TouchableOpacity className=" p-2 rounded-md flex-row items-center">
          <Text className=" text-sea-ink text-lg dark:text-white">Home</Text>
        </TouchableOpacity>
      </Link>

      <Link href="../Pages/BtnPage" asChild>
        <TouchableOpacity className=" p-2 rounded-md flex-row items-center">
          <Text className="text-sea-ink text-lg dark:text-white">Buttons</Text>
        </TouchableOpacity>
      </Link>

      {/* Removed m-2 p-1 to match Home alignment */}
      <Link href="../Pages/settings" asChild>
        <TouchableOpacity className=" p-2 rounded-md flex-row items-center">
          <SettingsIcon color={iconColor} size={28} strokeWidth={2} />
        </TouchableOpacity>
      </Link>
    </View>
  );
}
