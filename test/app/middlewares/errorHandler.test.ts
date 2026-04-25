import { describe, it, expect, vi, beforeEach } from "vitest";
import type { NextFunction, Request, Response } from "express";
import { errorHandler } from "../../../server/app/middlewares/errorHandler.js";
import { logger } from "../../../server/shared/logger.js";

vi.mock("../../../server/shared/logger.js", () => ({
  logger: {
    error: vi.fn(),
    warn: vi.fn(),
    info: vi.fn(),
    debug: vi.fn(),
  },
}));

function createMockRes(): Response {
  const res = {} as Response;
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res;
}

describe("errorHandler", () => {
  let req: Request;
  let res: Response;
  let next: NextFunction;

  beforeEach(() => {
    vi.clearAllMocks();
    req = { method: "GET", url: "/widgets" } as Request;
    res = createMockRes();
    next = vi.fn();
  });

  it("responds with 500 and a generic message", () => {
    errorHandler(new Error("boom"), req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: "Internal server error" });
  });

  it("logs Error instances with the error message", () => {
    const err = new Error("kaboom");

    errorHandler(err, req, res, next);

    expect(logger.error).toHaveBeenCalledWith({ err, method: "GET", url: "/widgets" }, "kaboom");
  });

  it("logs non-Error values with a generic message", () => {
    errorHandler("string failure", req, res, next);

    expect(logger.error).toHaveBeenCalledWith(
      { err: "string failure", method: "GET", url: "/widgets" },
      "Internal server error",
    );
    expect(res.status).toHaveBeenCalledWith(500);
  });

  it("does not call next", () => {
    errorHandler(new Error("nope"), req, res, next);
    expect(next).not.toHaveBeenCalled();
  });
});
