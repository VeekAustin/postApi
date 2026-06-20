import express, { Application, Request, Response } from "express";
import postRoutes from "./routes/post.routes";
import { errorHandler } from "./middleware/errorHandler";

const app: Application = express();

// ── Middleware ──────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health Check ────────────────────────────
app.get("/", (req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Posts API is running 🚀",
  });
});

// ── Routes ──────────────────────────────────
app.use("/api/posts", postRoutes);

// ── 404 Handler ─────────────────────────────
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ── Error Handler ────────────────────────────
app.use(errorHandler);

export default app;