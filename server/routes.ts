import type { Express } from "express";
import { createServer, type Server } from "http";
import { heartDiseasePredictionSchema } from "@shared/schema";
import { predictHeartDisease } from "./ml-model";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Heart Disease Prediction Endpoint
  app.post("/api/predict", async (req, res) => {
    try {
      // Validate request body
      const validationResult = heartDiseasePredictionSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        const errorMessage = fromZodError(validationResult.error);
        return res.status(400).json({ 
          error: "Invalid input data", 
          details: errorMessage.toString() 
        });
      }

      // Get prediction from ML model
      const prediction = predictHeartDisease(validationResult.data);
      
      return res.json(prediction);
    } catch (error) {
      console.error("Prediction error:", error);
      return res.status(500).json({ 
        error: "Internal server error during prediction",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
