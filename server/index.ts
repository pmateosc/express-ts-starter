import { ExpressApp } from "./app/ExpressApp.js";
import { env } from "./shared/environment/config.js";

let expressApp: ExpressApp;
try {
  expressApp = new ExpressApp(env.PORT);
  expressApp.start();
} catch (error) {
  console.error(error);
  process.exit(1);
}

process.on("SIGTERM", () => {
  expressApp.stop();
});

process.on("SIGINT", () => {
  expressApp.stop();
});
