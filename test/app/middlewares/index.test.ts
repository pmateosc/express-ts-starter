import { describe, it, expect } from "vitest";
import * as middlewares from "../../../server/app/middlewares/index.js";

describe("middlewares barrel", () => {
  it("re-exports every middleware", () => {
    expect(typeof middlewares.errorHandler).toBe("function");
    expect(typeof middlewares.loggingRoute).toBe("function");
    expect(typeof middlewares.notFoundHandler).toBe("function");
    expect(typeof middlewares.validationErrorHandler).toBe("function");
  });
});
