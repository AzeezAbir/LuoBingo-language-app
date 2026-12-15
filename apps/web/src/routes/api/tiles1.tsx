import { createFileRoute } from "@tanstack/react-router";
import { handleGetTiles1 } from "@luobingo/shared/api/handlers";

export const Route = createFileRoute("/api/tiles1")({
  server: {
    handlers: {
      GET: handleGetTiles1,
    },
  },
});
