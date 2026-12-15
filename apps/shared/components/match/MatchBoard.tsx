import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { useMatchStore } from '../../store/matchStore';
import ContMatch from './container';
import type { Word } from '../../types/match';

interface MatchBoardProps {
  words: Word[];
  // onCorrect is now handled internally by matchStore -> demoStore, but we keep the prop signature if needed by parent
  onCorrect?: () => void;
}

export default function MatchBoard({ words }: MatchBoardProps) {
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
    <View className="w-full flex-1 flex flex-col justify-center p-4">
      <View className="text-center md:text-left mt-2 mb-4 w-full">
        <Text className="text-2xl md:text-3xl font-extrabold text-foreground tracking-wide font-sans mb-1 text-center">
          Tap the matching pairs
        </Text>
      </View>
      <View className="w-full flex-1 flex flex-col justify-center my-auto">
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
