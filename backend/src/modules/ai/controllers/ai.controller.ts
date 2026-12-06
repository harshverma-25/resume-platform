import { Request, Response, NextFunction } from "express";
import { AIService } from "../services/ai.service.js";
import { ValidationError } from "../../../shared/errors/custom.error.js";

const aiService = new AIService();

export class AIController {
  async analyzeATS(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.file) {
        throw new ValidationError("Please upload a resume PDF file.");
      }
      const result = await aiService.analyzeResumeATS(req.file);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
}
