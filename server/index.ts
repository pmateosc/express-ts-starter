import { ExpressApp } from "./app/ExpressApp.js";

let expressApp: ExpressApp;
try {
  expressApp = new ExpressApp(Number(process.env.PORT));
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
