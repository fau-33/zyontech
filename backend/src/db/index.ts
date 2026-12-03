import 'dotenv/config';
import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema.js';

export function createDb(databaseUrl: string) {
  const sql = neon(databaseUrl);
  return drizzle(sql, { schema });
}

export type Database = ReturnType<typeof createDb>;

export const DRIZZLE_DB = Symbol('DRIZZLE_DB');

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export const db: Database = createDb(databaseUrl);

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE_DB,
      inject: [ConfigService],
      useFactory: (configService: ConfigService): Database => {
        const url = configService.getOrThrow<string>('DATABASE_URL');
        return createDb(url);
      },
    },
  ],
  exports: [DRIZZLE_DB],
})
export class DatabaseModule {}
