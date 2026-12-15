import { createFileRoute } from "@tanstack/react-router";
import clientPromise from "@luobingo/shared/lib/mongodb";
import { ObjectId } from "mongodb";

export const Route = createFileRoute("/api/test")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const client = await clientPromise;
          const db = client.db("LuoBingo");
          const docs = await db.collection("test").find({}).toArray();

          const formattedDocs = docs.map((doc: any) => ({
            id: doc._id.toString(),
            question: doc.question || "",
            options: doc.options || [],
            type: doc.type || "mcq",
            correctAnswer: doc.correctAnswer || doc.correctOption || doc.answer || "",
          }));

          return new Response(JSON.stringify(formattedDocs), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err: any) {
          console.error("Failed to fetch test collection:", err);
          return new Response(
            JSON.stringify({ error: "Failed to fetch test collection", message: err?.message }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
      POST: async ({ request }) => {
        try {
          const body = await (request as Request).json();
          const { questionId, selectedAnswer } = body;

          const client = await clientPromise;
          const db = client.db("LuoBingo");
          const question = await db.collection("test").findOne({ _id: new ObjectId(questionId) });

          if (!question) {
            return new Response(JSON.stringify({ error: "Question not found" }), {
              status: 404,
              headers: { "Content-Type": "application/json" },
            });
          }

          const correct = question.correctAnswer || question.correctOption || question.answer;
          const isCorrect = correct === selectedAnswer;

          return new Response(JSON.stringify({ isCorrect }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        } catch (err: any) {
          console.error("Failed to validate test answer:", err);
          return new Response(
            JSON.stringify({ error: "Failed to validate answer", message: err?.message }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },
});
