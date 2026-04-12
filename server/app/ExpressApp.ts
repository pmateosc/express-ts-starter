import express from "express";
import { Server } from "http";

export class ExpressApp {
  private app: express.Express;
  private port: number;
  private server?: Server;

  constructor(port: number) {
    this.app = express();
    this.port = port || 8080;
  }

  start() {
    this.server = this.app.listen(this.port, () => {
      console.log(`Server is running at http://localhost:${this.port} in ${this.app.get("env")} mode`);
    });
  }

  stop() {
    this.server?.close();
    console.log(`Server stopped on port ${this.port}`);
  }
}
