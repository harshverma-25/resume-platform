import { Router } from "express";
import multer from "multer";
import { AIController } from "../controllers/ai.controller.js";
import { CustomError } from "../../../shared/errors/custom.error.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new CustomError("Only PDF files are allowed", 415, "UNSUPPORTED_FILE_TYPE"));
    }
  }
});

const router = Router();
const controller = new AIController();

router.post("/analyze", upload.single("resume"), (req, res, next) =>
  controller.analyzeATS(req, res, next)
);

export default router;
export { router as atsRoutes };
