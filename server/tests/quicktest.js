/**
 * Pinecone Quick Test
 * Upserts sample records and runs a semantic search with reranking.
 * Run after creating the index: npm run create-index (or pc index create ...)
 */
import { config } from "dotenv";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { Pinecone } from "@pinecone-database/pinecone";

// Load root .env (project root, one level up from server/)
const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(__dirname, "../../.env") });

const apiKey = process.env.PINECONE_API_KEY;
if (!apiKey) {
  throw new Error("PINECONE_API_KEY not set. Add it to the project root .env file.");
}

const pc = new Pinecone({ apiKey });
const INDEX_NAME = "agentic-quickstart-test";
const NAMESPACE = "example-namespace";

// Sample data (from Pinecone quickstart)
const records = [
  { _id: "rec1", content: "The Eiffel Tower was completed in 1889 and stands in Paris, France.", category: "history" },
  { _id: "rec2", content: "Photosynthesis allows plants to convert sunlight into energy.", category: "science" },
  { _id: "rec5", content: "Shakespeare wrote many famous plays, including Hamlet and Macbeth.", category: "literature" },
  { _id: "rec7", content: "The Great Wall of China was built to protect against invasions.", category: "history" },
  { _id: "rec15", content: "Leonardo da Vinci painted the Mona Lisa.", category: "art" },
  { _id: "rec17", content: "The Pyramids of Giza are among the Seven Wonders of the Ancient World.", category: "history" },
  { _id: "rec21", content: "The Statue of Liberty was a gift from France to the United States.", category: "history" },
  { _id: "rec26", content: "Rome was once the center of a vast empire.", category: "history" },
  { _id: "rec33", content: "The violin is a string instrument commonly used in orchestras.", category: "music" },
  { _id: "rec38", content: "The Taj Mahal is a mausoleum built by Emperor Shah Jahan.", category: "history" },
  { _id: "rec48", content: "Vincent van Gogh painted Starry Night.", category: "art" },
  { _id: "rec50", content: "Renewable energy sources include wind, solar, and hydroelectric power.", category: "energy" },
];

async function main() {
  const index = pc.index(INDEX_NAME);

  console.log("Upserting", records.length, "records into namespace", NAMESPACE, "...");
  await index.namespace(NAMESPACE).upsertRecords(records);
  console.log("Upsert done.\nWaiting 10s for indexing...");
  await new Promise((r) => setTimeout(r, 10000));

  const query = "Famous historical structures and monuments";
  console.log("Search query:", query, "\n");

  const rerankedResults = await index.namespace(NAMESPACE).searchRecords({
    query: {
      topK: 10,
      inputs: { text: query },
    },
    rerank: {
      model: "bge-reranker-v2-m3",
      topN: 10,
      rankFields: ["content"],
    },
  });

  console.log("Reranked results:");
  for (const hit of rerankedResults.result.hits) {
    const fields = hit.fields || {};
    const category = String(fields.category ?? "unknown");
    const content = String(fields.content ?? "");
    console.log(
      `  id: ${hit._id.padEnd(6)} | score: ${String(hit._score?.toFixed(2) ?? "").padEnd(5)} | ${category.padEnd(10)} | ${content.substring(0, 50)}...`
    );
  }
  console.log("\nQuick test complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
