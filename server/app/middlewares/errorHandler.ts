import { NextFunction, Request, Response } from "express";
import { logger } from "../../shared/logger.js";

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  const message = err instanceof Error ? err.message : "Internal server error";
  logger.error({ err, method: req.method, url: req.url }, message);
  res.status(500).json({ message: "Internal server error" });
}
