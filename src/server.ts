import express, { Express, Request, Response } from "express";
import cors from "cors";
import { config as DotEven } from "dotenv";
DotEven();
import { config, databaseconnection, swaggerDocs } from "./config";
import { mainRouter } from "./routes";

const app: Express = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to our Server",
    documentation: `Visit http://localhost:${config.port}/api-docs for API documentation`,
    apiBase: config.prefix,
  });
});

// API routes with prefix
app.use(config.prefix, mainRouter);

// Setup Swagger documentation
swaggerDocs(app, config.port);

// 404 handler - MUST be last
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    error: "Not Found",
    statusCode: 404,
    path: req.originalUrl,
  });
});

// Global error handler (optional but recommended)
app.use((err: Error, req: Request, res: Response, next: Function) => {
  console.error("❌ Server Error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong',
    statusCode: 500,
  });
});

// Database connection and server start
databaseconnection().then(() => {
  app.listen(config.port, () => {
    console.log(`🚀 Our Server is running on port ${config.port}`);
    console.log(`🔗 Base URL: http://localhost:${config.port}${config.prefix}`);
    console.log(`📚 API Documentation: http://localhost:${config.port}/api-docs`);
    console.log(`📄 Swagger JSON: http://localhost:${config.port}/api-docs.json`);
    
  });
}).catch((error) => {
  console.error("❌ Failed to start server:", error);
    process.exit(1);
});

export default app;