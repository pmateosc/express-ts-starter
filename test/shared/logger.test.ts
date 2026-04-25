import { describe, it, expect } from "vitest";
import { logger } from "../../server/shared/logger.js";

describe("logger", () => {
  it("exposes the standard pino level methods", () => {
    expect(typeof logger.info).toBe("function");
    expect(typeof logger.warn).toBe("function");
    expect(typeof logger.error).toBe("function");
    expect(typeof logger.debug).toBe("function");
    expect(typeof logger.trace).toBe("function");
    expect(typeof logger.fatal).toBe("function");
  });

  it("uses LOG_LEVEL when set, otherwise defaults to 'info'", () => {
    expect(["trace", "debug", "info", "warn", "error", "fatal"]).toContain(logger.level);
    if (process.env.LOG_LEVEL) {
      expect(logger.level).toBe(process.env.LOG_LEVEL);
    } else {
      expect(logger.level).toBe("info");
    }
  });
});
