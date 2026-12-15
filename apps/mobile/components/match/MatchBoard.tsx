import { useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useMatchStore, type Word } from "@luobingo/shared";
import ContMatch from "./container";

interface MatchBoardProps {
  words: Word[];
  onCorrect: () => void;
}

export default function MatchBoard({ words, onCorrect }: MatchBoardProps) {
  const columns = useMatchStore((state) => state.columns);
  const selection = useMatchStore((state) => state.selection);
  const matched = useMatchStore((state) => state.matched);
  const wrongPair = useMatchStore((state) => state.wrongPair);
  const successPair = useMatchStore((state) => state.successPair);
  const handleSelect = useMatchStore((state) => state.handleSelect);
  const init = useMatchStore((state) => state.init);

  useEffect(() => {
    init(words);
  }, [words]);

  return (
    <View className="w-full flex-1 flex-col">
      <View className="mt-2 mb-4 w-full flex-row justify-between items-center">
        <Text 
          adjustsFontSizeToFit 
          numberOfLines={1}
          className="text-2xl font-extrabold text-slate-800 dark:text-white tracking-wide mb-1"
        >
          Tap the matching pairs
        </Text>
        <TouchableOpacity onPress={onCorrect} className="px-2 py-1">
          <Text className="text-xs font-bold text-slate-400 dark:text-slate-500 underline">
            [Skip]
          </Text>
        </TouchableOpacity>
      </View>
      <View className="w-full flex-1 flex-col justify-center my-auto">
        <ContMatch
          leftData={columns.left}
          rightData={columns.right}
          onSelect={handleSelect}
          selection={selection}
          matched={matched}
          wrongPair={wrongPair}
          successPair={successPair}
        />
      </View>
    </View>
  );
}
