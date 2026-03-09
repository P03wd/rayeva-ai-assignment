import { generateProposal } from "../../services/proposalservice.js";

export async function proposalAPI(req, res) {
  const { budget } = req.body;

  try {
    const result = await generateProposal(budget);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Proposal generation failed" });
  }
}