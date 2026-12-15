/// <reference path="./global.d.ts" />

// Export shared utilities, constants, or types here
export const APP_NAME = "LuoBingo";
export const SUPPORTED_LANGUAGES = ["Luo", "English"];

// Match game exports
export * from "./types/match";
export { useMatchStore } from "./store/matchStore";
export { default as MatchBoard } from "./components/match/MatchBoard";

// React Query exports
export { sharedQueryClient } from "./lib/queryClient";
export {
  useQuery,
  useMutation,
  QueryClientProvider,
  useQueryClient,
} from "@tanstack/react-query";

// Axios and Zustand
export { api } from "./lib/api";
export { default as axios } from "axios";
export { create as createStore } from "zustand";

// Utility exports
export { cn } from "./lib/utils";

export * from "./components/ui/Button";
export * from './api/testQuery';
