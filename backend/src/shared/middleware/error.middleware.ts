import { Request, Response, NextFunction } from "express";
import { CustomError } from "../errors/custom.error.js";
import { Logger } from "../../infrastructure/logger/logger.js";
import { env } from "../../config/env.js";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let code = "INTERNAL_SERVER_ERROR";
  let message = "Something went wrong";

  if (err instanceof CustomError) {
    statusCode = err.statusCode;
    code = err.code;
    message = err.message;
  } else if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
    code = "FILE_TOO_LARGE";
    message = "Uploaded file exceeds 5MB size limit";
  } else if (err instanceof Error) {
    message = err.message;
  }

  Logger.error(`${req.method} ${req.originalUrl} - Error: ${message}`, err);

  const isProd = env.NODE_ENV === "production";
  const finalMessage = isProd && statusCode === 500 ? "Something went wrong" : message;

  res.status(statusCode).json({
    success: false,
    message: finalMessage,
    error: { code }
  });
};
