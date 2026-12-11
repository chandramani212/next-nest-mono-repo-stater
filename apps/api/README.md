# With-NestJs | API

## Getting Started

From the repo root, start the API (and its workspace dependencies) in watch mode:

```bash
pnpm --filter api dev
```

The server runs at [localhost:3001](http://localhost:3001):

| Path | Description |
|------|-------------|
| `GET /health` | Liveness check (not rate-limited) |
| `/links` | Sample CRUD API, backed by [LinksService](./src/links/links.service.ts) (in-memory) |
| `/api/docs` | Swagger UI (disabled by default in production) |

## Configuration

Settings come from environment variables or an `apps/api/.env` file. Copy [`.env.example`](./.env.example) to get started. Every value is optional and validated at startup; the app refuses to boot on an invalid value.

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `development` | `development`, `production` or `test` |
| `PORT` | `3001` | HTTP port |
| `CORS_ORIGINS` | `http://localhost:3000` | Comma-separated list of allowed origins |
| `SWAGGER_ENABLED` | `true` (`false` in production) | Serve Swagger UI at `/api/docs` |
| `THROTTLE_TTL` | `60000` | Rate-limit window in milliseconds |
| `THROTTLE_LIMIT` | `100` | Max requests per client per window |

When running through Turborepo, these variables are passed to `dev` via the `env` list in the root `turbo.json`; add new variables there too.

Security headers are set with [helmet](https://helmetjs.github.io/), and the process shuts down gracefully on `SIGTERM`/`SIGINT`.

## Learn More

Learn more about `NestJs` with following resources:

- [Official Documentation](https://docs.nestjs.com) - A progressive Node.js framework for building efficient, reliable and scalable server-side applications.
- [Official NestJS Courses](https://courses.nestjs.com) - Learn everything you need to master NestJS and tackle modern backend applications at any scale.
- [GitHub Repo](https://github.com/nestjs/nest)
