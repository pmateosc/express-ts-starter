import "reflect-metadata";
import { describe, it, expect, beforeEach } from "vitest";
import { injectable } from "tsyringe";
import { container, iocContainer } from "../../../server/shared/ioc/container.js";

@injectable()
class SampleService {
  ping() {
    return "pong";
  }
}

@injectable()
class SampleConsumer {
  constructor(public readonly service: SampleService) {}
}

describe("iocContainer", () => {
  beforeEach(() => {
    container.clearInstances();
  });

  it("resolves a class via iocContainer.get", () => {
    const instance = iocContainer.get(SampleService);

    expect(instance).toBeInstanceOf(SampleService);
    expect(instance.ping()).toBe("pong");
  });

  it("injects dependencies declared on the constructor", () => {
    const consumer = iocContainer.get(SampleConsumer);

    expect(consumer).toBeInstanceOf(SampleConsumer);
    expect(consumer.service).toBeInstanceOf(SampleService);
  });

  it("returns a fresh instance each time by default (transient lifetime)", () => {
    const a = iocContainer.get(SampleService);
    const b = iocContainer.get(SampleService);

    expect(a).not.toBe(b);
  });

  it("re-exports the underlying tsyringe container", () => {
    expect(container).toBeDefined();
    expect(typeof container.resolve).toBe("function");
    expect(typeof container.register).toBe("function");
  });
});
