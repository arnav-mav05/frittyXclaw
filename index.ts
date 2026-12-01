#!/usr/bin/env bun

import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";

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

await program.parseAsync(process.argv);
