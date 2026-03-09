import { generateCategory } from "../../services/categoryservice.js";

export async function categoryAPI(req, res) {
  const { description } = req.body;

  try {
    const result = await generateCategory(description);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "AI generation failed" });
  }
}