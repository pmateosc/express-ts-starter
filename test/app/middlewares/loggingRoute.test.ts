import { describe, it, expect, vi, beforeEach } from "vitest";
import type { NextFunction, Request, Response } from "express";
import { loggingRoute } from "../../../server/app/middlewares/loggingRoute.js";
import { logger } from "../../../server/shared/logger.js";

vi.mock("../../../server/shared/logger.js", () => ({
  logger: {
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  },
}));

describe("loggingRoute", () => {
  let next: NextFunction;
  const res = {} as Response;

  beforeEach(() => {
    vi.clearAllMocks();
    next = vi.fn();
  });

  it("logs the method and url", () => {
    const req = { method: "GET", url: "/widgets" } as Request;

    loggingRoute(req, res, next);

    expect(logger.info).toHaveBeenCalledWith("GET /widgets");
  });

  it("calls next exactly once with no arguments", () => {
    const req = { method: "POST", url: "/widgets" } as Request;

    loggingRoute(req, res, next);

    expect(next).toHaveBeenCalledOnce();
    expect(next).toHaveBeenCalledWith();
  });

  it.each([
    ["GET", "/health"],
    ["POST", "/users"],
    ["PUT", "/users/42"],
    ["DELETE", "/users/42"],
    ["PATCH", "/users/42?force=true"],
  ])("logs %s %s", (method, url) => {
    loggingRoute({ method, url } as Request, res, next);
    expect(logger.info).toHaveBeenCalledWith(`${method} ${url}`);
  });
});
