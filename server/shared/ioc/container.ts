import "reflect-metadata";
import type { IocContainer } from "@tsoa/runtime";
import { container } from "tsyringe";

export { container };

export const iocContainer: IocContainer = {
  get<T>(controller: new (...args: never[]) => T): T {
    return container.resolve(controller as never);
  },
};
