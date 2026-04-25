import express, { Request, Response } from "express";
import { Server } from "http";
import swaggerUi from "swagger-ui-express";
import { RegisterRoutes } from "../app/routes/routes.js";
import { logger } from "../shared/logger.js";
import { errorHandler, loggingRoute, notFoundHandler, validationErrorHandler } from "./middlewares/index.js";

export class ExpressApp {
  private app: express.Express;
  private port: number;
  private server?: Server;

  constructor(port = 8080) {
    this.app = express();
    this.port = port;
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: false }));

    // Middlewares
    this.app.use(loggingRoute);
    this.setupSwagger();
    RegisterRoutes(this.app);
    this.setupErrorHandling();
  }

  private setupSwagger() {
    this.app.use("/docs", swaggerUi.serve, async (_req: Request, res: Response) => {
      const swaggerDocument = await import("../app/routes/swagger.json", { with: { type: "json" } });
      return res.send(swaggerUi.generateHTML(swaggerDocument.default));
    });
  }

  private setupErrorHandling() {
    this.app.use(notFoundHandler);
    this.app.use(validationErrorHandler);
    this.app.use(errorHandler);
  }

  start() {
    this.server = this.app.listen(this.port, () => {
      logger.info(`Server is running at http://localhost:${this.port} in ${this.app.get("env")} mode`);
      logger.info(`Swagger docs available at http://localhost:${this.port}/docs`);
    });
  }

  stop() {
    this.server?.close();
    logger.info(`Server stopped on port ${this.port}`);
  }
}
