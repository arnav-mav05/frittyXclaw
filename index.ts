#!/usr/bin/env bun

import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";
import { runSetup } from "./config/setup";
import { loadConfigIntoEnv } from "./config/config";

const program = new Command();

program
  .name("frittyXclaw")
  .description("frittyxclaw for fritties")
  .version("0.0.1");

program
  .command("wakeup")
  .description("show the banner and pick cli or telegram node")
  .action(async () => {
    await runWakeup()
  });

program
  .command("setup")
  .description("configure FrittyXClaw API keys")
  .action(async () => {
    await runSetup();
  });
  
  loadConfigIntoEnv();
  
await program.parseAsync(process.argv);
