import { Request, Response } from "express";
import { logger } from "../../shared/logger.js";

export function notFoundHandler(req: Request, res: Response) {
  logger.warn({ method: req.method, path: req.path, ip: req.ip }, "Rejecting unmatched route");
  res.status(404).json({ message: "Not found" });
}
