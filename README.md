# Express TS Starter

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D24-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![pnpm](https://img.shields.io/badge/pnpm-10.x-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Code Style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io/)

A minimal, opinionated starter for building HTTP APIs with **Express 5** and **TypeScript**. It comes wired up with OpenAPI generation via [tsoa](https://tsoa-community.github.io/docs/), dependency injection via [tsyringe](https://github.com/microsoft/tsyringe), structured logging via [pino](https://getpino.io/), Swagger UI for live documentation, and ESLint + Prettier for consistent code quality. Fork it, rename it, and start shipping.

## Features

- **Express 5** with native ESM and modern middleware stack
- **TypeScript** with strict mode and decorator metadata enabled
- **tsoa** controllers with auto-generated routes and OpenAPI 3 spec
- **Swagger UI** served at `/docs` from the generated spec
- **tsyringe** IoC container for clean dependency injection
- **pino** + `pino-pretty` for structured, fast logging
- Centralized error handling, validation error handling, and request logging middlewares
- Health check endpoint at `/health`
- **Vitest** unit tests with v8 coverage
- **ESLint** and **Prettier** preconfigured
- Multi-stage **Dockerfile** for small production images

## Tech stack

- [Node.js](https://nodejs.org/) (LTS)
- [pnpm](https://pnpm.io/) for dependency management
- [Express 5](https://expressjs.com/) — HTTP framework
- [TypeScript](https://www.typescriptlang.org/) — typed JavaScript
- [tsoa](https://tsoa-community.github.io/docs/) — OpenAPI-first controllers
- [tsyringe](https://github.com/microsoft/tsyringe) — dependency injection
- [pino](https://getpino.io/) — logging
- [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) — interactive API docs
- [Vitest](https://vitest.dev/) — unit testing

## Requirements

- Node.js `>= 24`
- pnpm `>= 10` (the repo pins `pnpm@10.33.0` via `packageManager`)
- Docker (optional, for containerized runs)

## Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/<your-username>/base-express-typescript.git
cd base-express-typescript
pnpm install
```

Create a `.env` file in the project root (values shown are the defaults):

```env
LOG_LEVEL="info"
PORT=9091
```

## Usage

### Development

Runs the server with hot reload and regenerates tsoa routes/spec on file changes:

```bash
pnpm dev
```

Once started:

- API base: `http://localhost:9091`
- Swagger UI: `http://localhost:9091/docs`
- Health check: `http://localhost:9091/health`

### Adding an endpoint

Create a controller under `server/app/controllers/` — tsoa will pick it up automatically:

```ts
import { Controller, Get, Route, Tags } from "tsoa";
import { injectable } from "tsyringe";

@injectable()
@Route("hello")
@Tags("Hello")
export class HelloController extends Controller {
  @Get()
  public async sayHello(): Promise<{ message: string }> {
    return { message: "Hello, world!" };
  }
}
```

Then run `pnpm tsoa:generate` (or just `pnpm dev`) to regenerate the routes and OpenAPI spec.

## Build and run

### Local build

```bash
pnpm build      # generates tsoa routes/spec, then compiles TypeScript to ./dist
pnpm start      # runs the compiled app from ./dist
```

### Docker

```bash
docker build -t base-express-typescript .
docker run --rm -p 9091:9091 --env-file .env base-express-typescript
```

## Scripts

| Script               | Description                                                     |
| -------------------- | --------------------------------------------------------------- |
| `pnpm dev`           | Start the dev server with hot reload and tsoa watch mode        |
| `pnpm build`         | Generate tsoa artifacts and compile TypeScript to `dist/`       |
| `pnpm start`         | Run the compiled app from `dist/`                               |
| `pnpm tsoa:generate` | Regenerate routes (`routes.ts`) and OpenAPI spec                |
| `pnpm test`          | Run the Vitest suite once                                       |
| `pnpm test:watch`    | Run Vitest in watch mode for TDD                                |
| `pnpm test:coverage` | Run the suite and emit a coverage report (`text`/`html`/`lcov`) |

## Testing

The project uses [Vitest](https://vitest.dev/) for unit testing. Tests live in the top-level `test/` directory, mirroring the `server/` layout.

### Run the suite

```bash
pnpm test            # run once
pnpm test:watch      # watch mode (re-runs on file change)
pnpm test:coverage   # generate a coverage report under ./coverage
```

### Layout

```
test/
├── setup.ts                                # imports reflect-metadata for tsyringe
├── app/
│   ├── controllers/
│   │   └── HealthController.test.ts
│   └── middlewares/
│       ├── errorHandler.test.ts
│       ├── index.test.ts
│       ├── loggingRoute.test.ts
│       ├── notFoundHandler.test.ts
│       └── validationErrorHandler.test.ts
└── shared/
    ├── ioc/
    │   └── container.test.ts
    └── logger.test.ts
```

### Conventions

- Test files end in `*.test.ts` and are picked up by Vitest via the `test/**/*.test.ts` glob in `vitest.config.ts`.
- Source modules are imported with explicit `.js` extensions (required by Node ESM) — Vitest resolves them transparently.
- The shared setup file (`test/setup.ts`) imports `reflect-metadata` once so that `tsyringe` decorator metadata is available in every test.
- Use `vi.mock()` to stub the logger or other shared collaborators when asserting behavior in isolation.

### Adding a test

Create a file alongside its source counterpart under `test/`. For example, a controller at `server/app/controllers/UserController.ts` should have its tests at `test/app/controllers/UserController.test.ts`.

## Project structure

```
.
├── server/
│   ├── app/
│   │   ├── controllers/      # tsoa controllers (auto-discovered)
│   │   ├── middlewares/      # error handling, validation, request logging
│   │   └── routes/           # generated by tsoa (do not edit manually)
│   ├── shared/
│   │   ├── ioc/              # tsyringe container module used by tsoa
│   │   └── logger.ts         # pino logger
│   └── index.ts              # entrypoint
└── test/                     # Vitest unit tests (mirrors server/)
```

## Contributing

Contributions are welcome. If you'd like to suggest a change:

1. Fork the repo and create your branch from `main`.
2. Make your changes and ensure `pnpm build` and `pnpm test` pass.
3. Open a pull request describing the motivation and the change.

For larger changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
