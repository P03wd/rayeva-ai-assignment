// import express from "express";
// import { categoryAPI } from "./api/category/route.js";
// import { proposalAPI } from "./api/proposal/route.js";
// import { generateCategory } from "./services/categoryservice.js";
// import { generateProposal } from "./services/proposalservice.js";

// const app = express();
// app.use(express.json());

// // POST APIs (used in Postman)
// app.post("/api/category", categoryAPI);
// app.post("/api/proposal", proposalAPI);

// // Home route
// app.get("/", (req, res) => {
//   res.send("Rayeva AI Assignment Server Running");
// });

// // Browser test routes
// app.get("/test-category", async (req, res) => {
//   const result = await generateCategory("Bamboo toothbrush with biodegradable handle");
//   res.json(result);
// });

// app.get("/test-proposal", async (req, res) => {
//   const result = await generateProposal(50000);
//   res.json(result);
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });
import express from "express";
import { categoryAPI } from "./api/category/route.js";
import { proposalAPI } from "./api/proposal/route.js";
import { generateCategory } from "./services/categoryservice.js";
import { generateProposal } from "./services/proposalservice.js";

const app = express();
app.use(express.json());

// POST APIs (for Postman)
app.post("/api/category", categoryAPI);
app.post("/api/proposal", proposalAPI);

// Home route
app.get("/", (req, res) => {
  res.send("Rayeva AI Assignment Server Running");
});

// Browser testing routes
app.get("/test-category", async (req, res) => {
  try {
    const result = await generateCategory("Bamboo toothbrush with biodegradable handle");
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Category generation failed" });
  }
});

app.get("/test-proposal", async (req, res) => {
  try {
    const result = await generateProposal(50000);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Proposal generation failed" });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

