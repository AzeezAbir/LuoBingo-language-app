import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";

interface WordWrapperProps {
  word: string;
  tooltip: string;
  isActive: boolean;
  onToggle: () => void;
}

interface BubbleProps {
  words?: WordWrapperProps[];
}

function WordWrapper({ word, tooltip, isActive, onToggle }: WordWrapperProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onToggle}
      className="mx-1 relative"
    >
      <View className="border-b-2 border-dotted border-slate-300 dark:border-slate-500 pb-0.5">
        <Text
          className={`text-xl font-medium ${
            isActive ? "text-[#1cb0f6]" : "text-slate-800 dark:text-white"
          }`}
        >
          {word}
        </Text>
      </View>

      {isActive && (
        <View 
          className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 items-center z-50" 
          style={{ width: 200 }}
        >
          <View className="bg-slate-800 dark:bg-[#37464f] py-1.5 px-3 rounded-lg border border-slate-700 dark:border-[#4f5d65]">
            <Text numberOfLines={1} className="text-white text-sm font-medium text-center">
              {tooltip}
            </Text>
          </View>
          <View className="w-2 h-2 bg-slate-800 dark:bg-[#37464f] rotate-45 -mt-1 border-r border-b border-slate-700 dark:border-[#4f5d65]" />
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function Bubble({ words }: BubbleProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const defaultWords = [
    { word: "Yo", tooltip: "I" },
    { word: "no", tooltip: "do not" },
    { word: "tengo", tooltip: "have" },
    { word: "mi", tooltip: "my" },
    { word: "pasaporte.", tooltip: "passport" },
  ];

  const displayWords = words ?? defaultWords;

  return (
    <View className="flex-row justify-center p-4 w-full">
      <View className="bg-white dark:bg-[#202F36] border-2 border-slate-200 dark:border-[#37464F] rounded-2xl p-4 w-full flex-row flex-wrap justify-center shadow-md">
        {displayWords.map((item, idx) => (
          <WordWrapper
            key={idx}
            word={item.word}
            tooltip={item.tooltip}
            isActive={activeIndex === idx}
            onToggle={() => setActiveIndex(activeIndex === idx ? null : idx)}
          />
        ))}
      </View>
    </View>
  );
}
