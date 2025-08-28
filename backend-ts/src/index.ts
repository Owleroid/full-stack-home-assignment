import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import itemsRouter from "./routes/items";
import statsRouter from "./routes/stats";
import { getCookie, notFound } from "./middleware/errorHandler";
import { ensureItemsExist } from "./init";

dotenv.config();

// Ensure items exist before starting server
ensureItemsExist();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:3010" }));
// Basic middleware
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/items", itemsRouter);
app.use("/api/stats", statsRouter);

// Not Found
app.use("*", notFound);
getCookie();

app.listen(port, () =>
  console.log("Backend running on http://localhost:" + port)
);
