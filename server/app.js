import express from "express";
import cors from "cors";
import helmet from "helmet";

import contactRoutes from "./routes/contactRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

//secuity headers
app.use(helmet());

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  }),
);

// Body Parsing Middleware
app.use(express.json({ limit: "10kb" }));

// Health Check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is running!",
  });
});

// Contact API Routes
app.use("/api/contact", contactRoutes);

// Handle unknown routes
app.use(notFound);

// Centralized Error Handler
app.use(errorHandler);

export default app;
