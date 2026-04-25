import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { HealthController } from "../../../server/app/controllers/HealthController.js";

describe("HealthController", () => {
  let controller: HealthController;

  beforeEach(() => {
    controller = new HealthController();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns status 'ok'", async () => {
    const result = await controller.check();
    expect(result.status).toBe("ok");
  });

  it("returns an ISO 8601 timestamp", async () => {
    vi.useFakeTimers();
    const now = new Date("2026-04-25T10:00:00.000Z");
    vi.setSystemTime(now);

    const result = await controller.check();

    expect(result.timestamp).toBe(now.toISOString());
  });

  it("returns the process uptime as a number", async () => {
    const uptimeSpy = vi.spyOn(process, "uptime").mockReturnValue(123.45);

    const result = await controller.check();

    expect(uptimeSpy).toHaveBeenCalledOnce();
    expect(result.uptime).toBe(123.45);
    uptimeSpy.mockRestore();
  });

  it("returns all expected fields", async () => {
    const result = await controller.check();
    expect(Object.keys(result).sort()).toEqual(["status", "timestamp", "uptime"]);
  });
});
