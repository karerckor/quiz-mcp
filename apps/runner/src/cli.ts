#!/usr/bin/env node
import { run } from "./run.js";

void run({
  argv: process.argv.slice(2),
  stdin: process.stdin,
  // isTTY is typed boolean but is undefined at runtime when stdin is piped.
  isStdinTty: (process.stdin.isTTY as boolean | undefined) ?? false,
}).then((code) => process.exit(code));
