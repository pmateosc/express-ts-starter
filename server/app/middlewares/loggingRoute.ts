import { NextFunction, Request, Response } from "express";
import { logger } from "../../shared/logger.js";

export function loggingRoute(req: Request, _res: Response, next: NextFunction) {
  logger.info(`${req.method} ${req.url}`);
  next();
}
