const { mkdirSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const line = "If you can read this, you can enter: make.fun bounties are free, pay real USDC in the open, and this $2 pool closes tonight.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
