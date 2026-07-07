## Setup / Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the repository root.

3. Generate Prisma client:

```bash
npm run prisma:generate
```

4. Apply migrations:

```bash
npx prisma migrate dev
```

5. (Optional) Seed local data:

```bash
npm run db:seed
```

## Configuration

Create `.env` with the following variables:

### Core

- `PORT` (example: `5000`)
- `NODE_ENV` (example: `development`)
- `APP_SECRET` (session secret)

### Database

- `DATABASE_URL` (required by Prisma, PostgreSQL connection string)
- `DB_URI` (read by service config; keep aligned with `DATABASE_URL` if used)

### JWT

- `JWT_ACCESS_TOKEN_SECRET`
- `JWT_ACCESS_TOKEN_EXPIRATION`
- `JWT_REFRESH_TOKEN_SECRET`
- `JWT_REFRESH_TOKEN_EXPIRATION`

### Google OAuth

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `GOOGLE_CALLBACK_URL`

### AI Service Integration

- `AI_SERVICE_URL`

### SSLCommerz Payment Integration

- `SSL_STORE_ID`
- `SSL_STORE_PASSWORD`
- `SSL_IS_LIVE`
- `SSL_SUCCESS_URL`
- `SSL_FAIL_URL`
- `SSL_CANCEL_URL`
- `SSL_IPN_URL`

## Running the Service

### Local (without Docker)

Run in development mode:

```bash
npm run dev
```

Build and run production mode:

```bash
npm run build
npm run start
```

Health check:

- `GET /health`

## API / Interfaces

### REST API Base

- Base path: `/api/v1`

### Main Route Groups

- `/api/auth`
- `/api/user`


## Database

- Primary database: PostgreSQL
- ORM: Prisma
- Prisma schema: `prisma/schema.prisma`
- Migration directory: `prisma/migrations/`

Useful commands:

```bash
npx prisma migrate dev
npx prisma migrate deploy
npm run prisma:generate
npm run db:seed
```

## Docker / Containerization

### Development stack (hot reload)

```bash
docker compose -f compose.dev.yaml up --build
```

- API exposed on `http://localhost:5000`
- Postgres runs in a sibling container

Stop:

```bash
docker compose -f compose.dev.yaml down
```

### Production-style local stack

```bash
docker compose up --build
```

Stop:

```bash
docker compose down
```
