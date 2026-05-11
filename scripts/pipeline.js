"use strict";
// End-to-end pipeline: date → events → script → rendered video.
// Usage: node scripts/pipeline.js [YYYY-MM-DD]
// Default date: today.

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

const { fetchEvents } = require("./fetch-events");
const { writeScript } = require("./write-script");

function today() {
  return new Date().toISOString().slice(0, 10);
}

function banner(msg) {
  const line = "─".repeat(msg.length + 4);
  console.log(`\n┌${line}┐`);
  console.log(`│  ${msg}  │`);
  console.log(`└${line}┘\n`);
}

async function renderVideo(dateStr, scriptData) {
  const remotionDir = path.join(__dirname, "..", "remotion-project");
  const nodeModules = path.join(remotionDir, "node_modules");

  if (!fs.existsSync(nodeModules)) {
    console.log("Installing Remotion dependencies (first run)…");
    execSync("npm install", { cwd: remotionDir, stdio: "inherit" });
  }

  const outDir = path.join(__dirname, "..", "outputs", "videos");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${dateStr}.mp4`);

  const props = JSON.stringify({
    date: scriptData.displayDate,
    hook: scriptData.hook,
    facts: scriptData.facts,
    whyItMatters: scriptData.whyItMatters,
    cta: scriptData.cta,
  });

  console.log("Rendering video with Remotion…");
  execSync(
    `npx remotion render src/index.ts OnThisDay "${outFile}" --props='${props}'`,
    { cwd: remotionDir, stdio: "inherit" }
  );

  console.log(`\nVideo saved → ${outFile}`);
  return outFile;
}

async function run() {
  const dateStr = process.argv[2] || today();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    console.error("Date must be in YYYY-MM-DD format, e.g. 2026-05-11");
    process.exit(1);
  }

  banner(`On This Day Pipeline — ${dateStr}`);

  // Step 1: Fetch events
  console.log("Step 1/3  Fetching historical events…");
  const events = await fetchEvents(dateStr);
  console.log(`  Top event: ${events[0].year} — ${events[0].text.slice(0, 70)}…\n`);

  // Step 2: Write script
  console.log("Step 2/3  Writing voiceover script with Claude…");
  const scriptData = await writeScript(dateStr);
  console.log(`  Title: ${scriptData.title}\n`);

  // Step 3: Render video
  console.log("Step 3/3  Rendering video…");
  const videoFile = await renderVideo(dateStr, scriptData);

  banner("Pipeline complete");
  console.log(`  Events  → outputs/events/${dateStr}.json`);
  console.log(`  Script  → outputs/scripts/${dateStr}.json`);
  console.log(`  Video   → ${videoFile}`);
}

run().catch((err) => {
  console.error(`\nPipeline failed: ${err.message}`);
  process.exit(1);
});
