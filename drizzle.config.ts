import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL! },
  out: './drizzle',
  schema: './src/lib/server/schema.ts'
});

/*
This is to be used with:
DATABASE_URL="postgres://user:pass@<rpi-tailnet-ip>:5433/dnd" npx drizzle-kit pull
 */