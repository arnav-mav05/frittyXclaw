
# 🦾 FrittyXClaw

**Your Personal AI Coding Agent — Right Inside Your Terminal and Telegram.**

FrittyXClaw is a multi-mode AI assistant that helps you build, explore, understand, and plan things using AI. Whether you prefer working from your terminal or interacting through Telegram, FrittyXClaw brings an AI-powered development experience wherever you need it.

## ✨ Features

FrittyXClaw provides two ways to interact with your AI assistant:

### 1. 💻 CLI Mode
Work directly from your terminal using the FrittyXClaw command-line interface.

### 2. 📱 Telegram Mode
Interact with your AI assistant through Telegram, either from your laptop or your mobile phone. Initialize your Telegram bot, configure your credentials, and access FrittyXClaw through your Telegram chat.

## 🧠 Three Powerful Modes

Both CLI and Telegram provide three core modes:

### 🤖 Agent Mode
Let FrittyXClaw build things for you. Give it a task, and it can execute actions and help you implement your ideas.

### 💬 Ask Mode
Have a doubt? Need an explanation? Ask anything and get AI-powered answers without asking the agent to modify your project.

### 📋 Plan Mode
Have an idea but don't know where to start? Use Plan Mode to organize your thoughts, customize your approach, and create a structured plan for your task.

## 🛡️ Execution & Approval

You stay in control of what FrittyXClaw does.

After it prepares changes, you can choose how to proceed:

- **Auto / Direct:** Allow the proposed changes to be applied directly.
- **Approve:** Review and approve changes one by one.
- **Review Changes:** Inspect what the agent is changing before proceeding.

You decide how much control the agent gets over your workflow.

## 🚀 Installation

### Prerequisites

Before installing FrittyXClaw, make sure you have:

- Node.js and npm
- [Bun](https://bun.sh/) installed on your system
- An OpenRouter API key
- A Firecrawl API key
- A Telegram bot token and Telegram Owner ID (for Telegram Mode)

### Install FrittyXClaw

Install globally using npm:

```bash
npm install -g frittyxclaw
```

Start FrittyXClaw:

```bash
frittyxclaw
```

## 🔑 API Key Configuration

FrittyXClaw requires API credentials to access its AI and web-search capabilities.

Create a `.env` file in the location from which your application loads environment variables.

Configure the following variables:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_DEFAULT_MODEL=your_default_model
FIRECRAWL_API_KEY=your_firecrawl_api_key

TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_OWNER_ID=your_telegram_owner_id
```

### Where to get your API keys?

| Credential | Where to get it |
|---|---|
| OpenRouter API Key | https://openrouter.ai/keys |
| OpenRouter Default Model | https://openrouter.ai/models |
| Firecrawl API Key | https://www.firecrawl.dev/ |
| Telegram Bot Token | https://t.me/BotFather |
| Telegram Owner ID | https://t.me/userinfobot |

**Important:** Never share your API keys or commit your `.env` file to GitHub.

## 💻 Using CLI Mode

1. Open your terminal.
2. Run:

```bash
frittyxclaw wakeup
```

3. Select CLI Mode from the main menu.
4. Choose one of the three modes:

   - Agent
   - Ask
   - Plan

5. Give FrittyXClaw your task and let it assist you.

## 📱 Using Telegram Mode

To use FrittyXClaw through Telegram:

### Step 1: Create a Telegram Bot

1. Open Telegram.
2. Search for [@BotFather](https://t.me/BotFather).
3. Send `/newbot`.
4. Follow the instructions to create your bot.
5. Copy your bot token.

### Step 2: Get Your Telegram Owner ID

1. Open [@userinfobot](https://t.me/userinfobot).
2. Start the bot.
3. Copy your Telegram user ID.

### Step 3: Configure Environment Variables

Add your credentials to your `.env` file:

```env
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_OWNER_ID=your_owner_id
```

### Step 4: Start Telegram Mode

1. Run FrittyXClaw:

```bash
frittyxclaw wakeup
```

2. Select Telegram Mode from the main menu.
3. Open your Telegram bot.
4. Start interacting with FrittyXClaw!

You can now use Agent, Ask, and Plan modes directly from Telegram.

## 🛠️ Tech Stack

- **Runtime:** Bun
- **Language:** TypeScript
- **CLI Framework:** Commander.js
- **AI Integration:** OpenRouter
- **Web Search & Scraping:** Firecrawl
- **Terminal UI:** Clack, Chalk, Figlet
- **Telegram Integration:** Telegraf

## 🔒 Security

- Keep your API keys private.
- Never upload `.env` files to public repositories.
- Keep your Telegram Owner ID configured correctly.
- Review agent-generated changes before approving them.

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome!

If you find a bug or have an idea for a new feature, feel free to open an issue or submit a pull request.

## 👨‍💻 Author

**Arnav Gupta**

- GitHub: [@arnav-mav05](https://github.com/arnav-mav05)

---

<p align="center">
  Made with ❤️ and a lot of AI by FrittyXClaw.
</p>
