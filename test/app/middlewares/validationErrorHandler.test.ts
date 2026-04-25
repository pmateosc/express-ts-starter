import { describe, it, expect, vi, beforeEach } from "vitest";
import type { NextFunction, Request, Response } from "express";
import { ValidateError } from "tsoa";
import { validationErrorHandler } from "../../../server/app/middlewares/validationErrorHandler.js";
import { logger } from "../../../server/shared/logger.js";

vi.mock("../../../server/shared/logger.js", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}));

function createMockRes(): Response {
  const res = {} as Response;
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
}

describe("validationErrorHandler", () => {
  const req = {} as Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    vi.clearAllMocks();
    res = createMockRes();
    next = vi.fn();
  });

  it("responds with 422 and the field details when given a ValidateError", () => {
    const fields = {
      name: { message: "Required", value: undefined },
    };
    const err = new ValidateError(fields, "validation failed");

    validationErrorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(422);
    expect(res.json).toHaveBeenCalledWith({
      message: "Validation failed",
      details: fields,
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("logs the failing fields when given a ValidateError", () => {
    const fields = { age: { message: "Must be a number", value: "abc" } };
    const err = new ValidateError(fields, "validation failed");

    validationErrorHandler(err, req, res, next);

    expect(logger.warn).toHaveBeenCalledWith({ fields }, "Validation error");
  });

  it("forwards non-ValidateError errors to next()", () => {
    const err = new Error("unexpected");

    validationErrorHandler(err, req, res, next);

    expect(next).toHaveBeenCalledWith(err);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(logger.warn).not.toHaveBeenCalled();
  });

  it("forwards non-Error thrown values to next()", () => {
    validationErrorHandler("oops", req, res, next);

    expect(next).toHaveBeenCalledWith("oops");
    expect(res.status).not.toHaveBeenCalled();
  });
});
