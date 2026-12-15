import { useMatchStore, type Word } from "@luobingo/shared";
import { useEffect } from "react";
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

  // Initialize the store when words are passed in
  useEffect(() => {
    init(words);
  }, [words]);

  // Temporary bridge to connect global store success to local web state
  useEffect(() => {
    if (words.length > 0 && matched.length === words.length) {
      onCorrect();
    }
  }, [matched.length, words.length, onCorrect]);

  return (
    <div className="w-full flex-1 flex flex-col">
      <div className="text-center md:text-left mt-2 mb-4 w-full">
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-wide font-sans mb-1">
          Tap the matching pairs
        </h2>
      </div>
      <div className="w-full flex-1 flex flex-col justify-center my-auto">
        <ContMatch
          leftData={columns.left}
          rightData={columns.right}
          onSelect={handleSelect}
          selection={selection}
          matched={matched}
          wrongPair={wrongPair}
          successPair={successPair}
        />
      </div>
    </div>
  );
}

