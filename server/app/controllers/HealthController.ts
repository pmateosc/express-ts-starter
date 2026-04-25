import { Controller, Get, Route, Tags } from "tsoa";
import { injectable } from "tsyringe";

interface HealthResponse {
  status: "ok";
  timestamp: string;
  uptime: number;
}

@injectable()
@Route("health")
@Tags("Health")
export class HealthController extends Controller {
  @Get()
  public async check(): Promise<HealthResponse> {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
