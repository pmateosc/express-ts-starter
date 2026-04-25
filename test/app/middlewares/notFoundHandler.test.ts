import { describe, it, expect, vi, beforeEach } from "vitest";
import type { Request, Response } from "express";
import { notFoundHandler } from "../../../server/app/middlewares/notFoundHandler.js";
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

describe("notFoundHandler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("responds with 404 and a 'Not found' message", () => {
    const req = { method: "GET", path: "/missing", ip: "127.0.0.1" } as Request;
    const res = createMockRes();

    notFoundHandler(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: "Not found" });
  });

  it("logs a warning with method, path and ip", () => {
    const req = { method: "POST", path: "/nope", ip: "10.0.0.1" } as Request;
    const res = createMockRes();

    notFoundHandler(req, res);

    expect(logger.warn).toHaveBeenCalledWith(
      { method: "POST", path: "/nope", ip: "10.0.0.1" },
      "Rejecting unmatched route",
    );
  });
});
