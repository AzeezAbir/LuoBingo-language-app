import { createFileRoute } from "@tanstack/react-router";
import { handleGetPick1, handlePostPick1 } from "@luobingo/shared/api/handlers";

export const Route = createFileRoute("/api/pick1")({
  server: {
    handlers: {
      GET: handleGetPick1,
      POST: async ({ request }) => handlePostPick1(request as any)
    }
  }
});
