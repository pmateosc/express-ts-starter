# base-express-typescript

Project to use as base with express + typescript configuration so you can fork this to use in your personal projects.

## What I use

- [pnpm](https://pnpm.io/): fastest and safer way to manage dependencies
- [NodeJs](https://nodejs.org/es): the lts JS runtime
- [Express](https://expressjs.com/): the web framework
- [Typescript](https://www.typescriptlang.org/): to use types in JS
- [OAS](https://swagger.io/resources/open-api/): the standard for our API

## Configuration

This is the default configuration to start a new project. This is the start point:

- [package.json](package.json)
- [tsconfig.json](tsconfig.json)

## Build and run app

```bash
docker build -t base-express-typescript .
docker run -p 9091:9091 base-express-typescript
```
