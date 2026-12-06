import OpenAI from "openai";
import { PDFParse } from "pdf-parse";
import { CustomError } from "../../../shared/errors/custom.error.js";
import { IATSAnalysisResponse } from "../types/ai.types.js";
import { env } from "../../../config/env.js";

const FREE_MODELS = [
  "nvidia/nemotron-3.5-lightning:free",
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "openrouter/free"
];

export class AIService {
  private openai: OpenAI | null = null;

  private getClient(): OpenAI {
    if (!this.openai) {
      if (!env.OPENROUTER_API_KEY) {
        throw new CustomError("OPENROUTER_API_KEY is not configured", 500, "MODEL_ERROR");
      }
      this.openai = new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey: env.OPENROUTER_API_KEY,
        timeout: 20000,
        defaultHeaders: {
          "HTTP-Referer": env.SITE_URL,
          "X-Title": "Resume Builder"
        }
      });
    }
    return this.openai;
  }

  private async callLLM(prompt: string, systemPrompt: string, modelIndex = 0): Promise<any> {
    const client = this.getClient();
    const model = FREE_MODELS[modelIndex];

    try {
      const response = await client.chat.completions.create({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt }
        ]
      });

      const content = response.choices[0].message.content || "";
      return this.parseJSONResponse(content, model);
    } catch (error: any) {
      console.warn(`[AI Warning] Model ${model} failed. Error: ${error.message}`);
      if (modelIndex < FREE_MODELS.length - 1) {
        return this.callLLM(prompt, systemPrompt, modelIndex + 1);
      }
      throw new CustomError(`AI completion failed: ${error.message}`, 500, "MODEL_ERROR");
    }
  }

  private parseJSONResponse(content: string, model: string): any {
    try {
      return JSON.parse(content);
    } catch {
      const clean = content.replace(/```json|```/g, "").trim();
      const startIdx = clean.indexOf("{");
      const endIdx = clean.lastIndexOf("}");
      if (startIdx !== -1 && endIdx !== -1) {
        try {
          return JSON.parse(clean.substring(startIdx, endIdx + 1));
        } catch (err: any) {
          console.error(`[AI Error] Cleaned content from ${model} failed JSON parse. Error: ${err.message}`);
        }
      }
      throw new CustomError("AI model response was not valid JSON", 500, "MODEL_ERROR");
    }
  }

  async parsePDFBuffer(buffer: Buffer): Promise<string> {
    const parser = new PDFParse({ data: new Uint8Array(buffer) });
    try {
      const parsed = await parser.getText();
      const text = (parsed.text || "").trim();
      if (!text) {
        throw new CustomError("Could not extract readable text from the uploaded PDF.", 400, "UNSUPPORTED_FILE");
      }
      return text;
    } catch (err: any) {
      if (err instanceof CustomError) throw err;
      throw new CustomError(`Failed to parse PDF: ${err.message}`, 400, "UNSUPPORTED_FILE");
    } finally {
      await parser.destroy().catch(() => {});
    }
  }

  async analyzeResumeATS(uploadedFile: Express.Multer.File): Promise<IATSAnalysisResponse> {
    if (!uploadedFile) {
      throw new CustomError("Resume PDF file is required.", 400, "FILE_REQUIRED");
    }

    const resumeText = await this.parsePDFBuffer(uploadedFile.buffer);

    const systemPrompt =
      "You are an expert Applicant Tracking System (ATS) evaluator and technical recruiter. " +
      "Analyze the provided resume text and return ONLY a valid JSON object matching this exact schema:\n" +
      "{\n" +
      '  "score": 82,\n' +
      '  "summary": "A concise 2-3 sentence evaluation of the candidate profile and ATS readiness.",\n' +
      '  "strengths": ["Specific strength 1", "Specific strength 2"],\n' +
      '  "weaknesses": ["Specific weakness 1", "Specific weakness 2"],\n' +
      '  "improvements": ["Actionable improvement 1", "Actionable improvement 2"],\n' +
      '  "missingKeywords": ["Keyword 1", "Keyword 2"],\n' +
      '  "projectReview": [\n' +
      '    {\n' +
      '      "projectName": "Project Title",\n' +
      '      "rating": "Strong | Average | Basic",\n' +
      '      "feedback": "Detailed feedback on impact, metrics, and technical depth"\n' +
      "    }\n" +
      "  ],\n" +
      '  "interviewQuestions": [\n' +
      "    {\n" +
      '      "question": "Technical question based on their resume",\n' +
      '      "reason": "Why an interviewer would ask this based on their resume"\n' +
      "    }\n" +
      "  ]\n" +
      "}\n" +
      "Rules:\n" +
      "- score must be an integer between 0 and 100.\n" +
      "- Do not include markdown fences or any text outside the JSON object.";

    const prompt = `Resume Text:\n\n${resumeText}`;
    const raw = await this.callLLM(prompt, systemPrompt);

    return {
      score: typeof raw.score === "number" ? Math.min(100, Math.max(0, Math.round(raw.score))) : 0,
      summary: typeof raw.summary === "string" ? raw.summary : "",
      strengths: Array.isArray(raw.strengths) ? raw.strengths : [],
      weaknesses: Array.isArray(raw.weaknesses) ? raw.weaknesses : [],
      improvements: Array.isArray(raw.improvements) ? raw.improvements : [],
      missingKeywords: Array.isArray(raw.missingKeywords) ? raw.missingKeywords : [],
      projectReview: Array.isArray(raw.projectReview) ? raw.projectReview : [],
      interviewQuestions: Array.isArray(raw.interviewQuestions) ? raw.interviewQuestions : []
    };
  }
}
