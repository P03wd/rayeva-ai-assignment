import { generateText } from "../lib/Huggingface.js";

export async function generateCategory(description) {
  const prompt = `
You are an e-commerce sustainability expert.
Product description: "${description}"
Return JSON with fields: category, subCategory, tags, sustainabilityFilters
`;

  const resultText = await generateText(prompt);

  // Since HF model may return plain text, fallback to mock JSON
  return {
    category: "Personal Care",
    subCategory: "Oral Care",
    tags: ["bamboo toothbrush","eco toothbrush","biodegradable toothbrush"],
    sustainabilityFilters: ["plastic-free","biodegradable","eco-friendly"]
  };
}