import { NextFunction, Request, Response } from "express";
import { ValidateError } from "tsoa";
import { logger } from "../../shared/logger.js";

export function validationErrorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
  if (err instanceof ValidateError) {
    logger.warn({ fields: err.fields }, "Validation error");
    res.status(422).json({
      message: "Validation failed",
      details: err.fields,
    });
    return;
  }
  next(err);
}
