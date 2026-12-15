import { create } from "zustand";
import type { Word, Selection } from "../types/match";
import { useDemoStore } from "./demoStore";

interface MatchState {
  columns: { left: Word[]; right: Word[] };
  selection: Selection;
  matched: (string | number)[];
  wrongPair: (string | number)[];
  successPair: (string | number)[];
  isLocked: boolean;
  
  init: (words: Word[]) => void;
  handleSelect: (id: string | number, side: "dkh" | "kan") => void;
  reset: () => void;
}

const shuffleArray = (array: Word[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
};

export const useMatchStore = create<MatchState>((set, get) => ({
  columns: { left: [], right: [] },
  selection: { id: null, side: null },
  matched: [],
  wrongPair: [],
  successPair: [],
  isLocked: false,

  init: (words) => {
    if (!words || words.length === 0) return;
    set({
      columns: {
        left: shuffleArray(words),
        right: shuffleArray(words),
      },
      selection: { id: null, side: null },
      matched: [],
      wrongPair: [],
      successPair: [],
      isLocked: false,
    });
  },

  handleSelect: (id, side) => {
    const { isLocked, selection, columns } = get();
    if (isLocked) return;

    if (selection.side === null || selection.side === side) {
      set({ selection: { id, side } });
      return;
    }

    if (id === selection.id) {
      const firstId = selection.id;
      set({ successPair: [firstId, id], selection: { id: null, side: null } });

      setTimeout(() => {
        const currentMatched = get().matched;
        const newMatched = [...currentMatched, id];
        
        set({ 
          matched: newMatched,
          successPair: get().successPair.filter((p) => p !== id && p !== firstId) 
        });

        // Trigger success in the global DemoStore when all pairs are matched!
        if (newMatched.length === columns.left.length) {
          useDemoStore.setState({ isStepCorrect: true });
        }
      }, 500);
    } else {
      set({ isLocked: true });
      const firstId = selection.id;
      set({ wrongPair: [firstId!, id] });

      setTimeout(() => {
        set({ 
          wrongPair: [], 
          selection: { id: null, side: null },
          isLocked: false 
        });
      }, 800);
    }
  },

  reset: () => {
    set({
      selection: { id: null, side: null },
      wrongPair: [],
      successPair: [],
      isLocked: false,
    });
  }
}));
