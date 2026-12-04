import { password, text, confirm, isCancel } from "@clack/prompts";

import { saveConfig, loadConfig } from "./config";

export async function runSetup() {
  console.log("\nWelcome to FrittyXClaw Setup!\n");

  const existingConfig = loadConfig();

  const openRouterKey = await password({
    message: "Enter your OpenRouter API Key:",
  });

  if (isCancel(openRouterKey)) return;

  const modelId = await text({
    message: "Enter your OpenRouter Model ID:",
    placeholder: "openai/gpt-4o-mini",
    validate(value) {
      if (!value?.trim()) return "Model ID is required";
    },
  });

  if (isCancel(modelId)) return;

  const config = {
    ...existingConfig,
    OPENROUTER_API_KEY: openRouterKey,
    OPENROUTER_DEFAULT_MODEL: modelId.trim(),
  };

  const useFirecrawl = await confirm({
    message: "Do you want to configure Firecrawl?",
    initialValue: true,
  });

  if (isCancel(useFirecrawl)) return;

  if (useFirecrawl) {
    const firecrawlKey = await password({
      message: "Enter your Firecrawl API Key:",
    });

    if (isCancel(firecrawlKey)) return;

    config.FIRECRAWL_API_KEY = firecrawlKey;
  }

  const useTelegram = await confirm({
    message: "Do you want to configure Telegram?",
    initialValue: false,
  });

  if (isCancel(useTelegram)) return;

  if (useTelegram) {
    const botToken = await password({
      message: "Enter your Telegram Bot Token:",
    });

    if (isCancel(botToken)) return;

    const ownerId = await text({
      message: "Enter your Telegram Owner ID:",
      validate(value) {
        if (!value?.trim()) return "Owner ID is required";
      },
    });

    if (isCancel(ownerId)) return;

    config.TELEGRAM_BOT_TOKEN = botToken;
    config.TELEGRAM_OWNER_ID = ownerId.trim();
  }

  saveConfig(config);

  console.log("\nFrittyXClaw configuration saved successfully!");
}
