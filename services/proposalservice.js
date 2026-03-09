import { generateText } from "../lib/Huggingface.js";

export async function generateProposal(budget) {
  const prompt = `
You are a sustainability consultant.
Suggest a product mix for budget ${budget}.
Return JSON with products, budgetAllocation, impactSummary.
`;

  const resultText = await generateText(prompt);

  return {
    products: [
      { name: "Bamboo Water Bottle", quantity: 100, estimatedCost: 20000 },
      { name: "Recycled Notebook", quantity: 200, estimatedCost: 15000 }
    ],
    budgetAllocation: budget,
    impactSummary: "This proposal reduces plastic waste and promotes recycled materials."
  };
}