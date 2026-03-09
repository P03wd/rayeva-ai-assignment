// lib/huggingface.js
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const HF_TOKEN = process.env.HF_API_KEY; // put your Hugging Face token in .env

export async function generateText(prompt) {
 const model = "bigscience/bloom-560m"; // or distilgpt2// free small model
  try {
    const response = await axios.post(
      `https://api-inference.huggingface.co/models/${model}`,
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    // response.data is usually an array
    return response.data[0]?.generated_text || prompt;
  } catch (err) {
    console.error("Hugging Face API error:", err.message);
    return prompt; // fallback
  }
}