import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

// Load base .env first, then optional environment-specific file (src/config/envs/<ENV>.env)
dotenv.config({ quiet: true });

const targetEnv = process.env.ENV ?? 'dev';
const envFilePath = path.resolve(__dirname, 'envs', `${targetEnv}.env`);

if (fs.existsSync(envFilePath)) {
  dotenv.config({ path: envFilePath, override: true, quiet: true });
}

export interface EnvConfig {
  env: string;
  webBaseUrl: string;
  apiBaseUrl: string;
  apiToken?: string;
  headless: boolean;
  timeout: number;
  logLevel: string;
}

export const envConfig: EnvConfig = {
  env: targetEnv,
  webBaseUrl: process.env.WEB_BASE_URL ?? 'https://playwright.dev',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
  apiToken: process.env.API_TOKEN || undefined,
  headless: (process.env.HEADLESS ?? 'true').toLowerCase() !== 'false',
  timeout: Number(process.env.DEFAULT_TIMEOUT ?? 30_000),
  logLevel: (process.env.LOG_LEVEL ?? 'info').toLowerCase(),
};
