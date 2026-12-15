import { createFileRoute } from "@tanstack/react-router";
import { handleGetTranslate1 } from "@luobingo/shared/api/handlers";

export const Route = createFileRoute("/api/translate1")({
  server: {
    handlers: {
      GET: handleGetTranslate1,
    },
  },
});
