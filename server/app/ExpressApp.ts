import express from "express";
import { Server } from "http";
import { logger } from "../shared/logger.js";

export class ExpressApp {
  private app: express.Express;
  private port: number;
  private server?: Server;

  constructor(port: number) {
    this.app = express();
    this.port = port || 8080;
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));

    // Reject any unmatched route sending 400
    this.app.use((req, res) => {
      logger.warn({ method: req.method, url: req.url }, "Rejecting unmatched route");
      res.status(400).send();
    });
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
