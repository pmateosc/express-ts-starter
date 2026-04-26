import pino from "pino";
import { env } from "./environment/config.js";

const transport =
  env.NODE_ENV !== "production"
    ? { target: "pino-pretty", options: { colorize: true, singleLine: false } }
    : undefined;

export const logger = pino({
  level: env.LOG_LEVEL,
  transport,
});
