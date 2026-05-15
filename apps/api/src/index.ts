import cors from "cors";
import express from "express";

import { getTodos } from "./data/index.js";

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.get("/todos", (_request, response) => {
  response.json(getTodos());
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});
