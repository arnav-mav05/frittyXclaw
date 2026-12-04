import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const CONFIG_DIR = path.join(
  process.env.APPDATA || os.homedir(),
  "frittyxclaw",
);

const CONFIG_FILE = path.join(CONFIG_DIR, "config.json");

export interface FrittyConfig {
  OPENROUTER_API_KEY: string;
  OPENROUTER_DEFAULT_MODEL: string;
  FIRECRAWL_API_KEY?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_OWNER_ID?: string;
}

export function saveConfig(config: FrittyConfig) {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });

  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2), "utf-8");
}

export function loadConfig(): FrittyConfig | null {
  if (!fs.existsSync(CONFIG_FILE)) {
    return null;
  }

  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
}

export function loadConfigIntoEnv() {
  const config = loadConfig();

  if (!config) return;

  process.env.OPENROUTER_API_KEY ??= config.OPENROUTER_API_KEY;
  process.env.OPENROUTER_DEFAULT_MODEL ??= config.OPENROUTER_DEFAULT_MODEL;

  if (config.FIRECRAWL_API_KEY) {
    process.env.FIRECRAWL_API_KEY ??= config.FIRECRAWL_API_KEY;
  }

  if (config.TELEGRAM_BOT_TOKEN) {
    process.env.TELEGRAM_BOT_TOKEN ??= config.TELEGRAM_BOT_TOKEN;
  }

  if (config.TELEGRAM_OWNER_ID) {
    process.env.TELEGRAM_OWNER_ID ??= config.TELEGRAM_OWNER_ID;
  }
}