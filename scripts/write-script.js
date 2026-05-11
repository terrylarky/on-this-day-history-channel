"use strict";
// Calls Claude to turn a historical event into a voiceover script + YouTube metadata.
// Usage: node scripts/write-script.js <YYYY-MM-DD>
// Reads:  outputs/events/<date>.json
// Saves:  outputs/scripts/<date>.json

require("dotenv").config();
const Anthropic = require("@anthropic-ai/sdk");
const fs = require("fs");
const path = require("path");

const SYSTEM_PROMPT = `You are a scriptwriter for an "On This Day" YouTube Shorts history channel.
Write in UK English. Be factual, dramatic, and concise.
Video structure: hook (3 seconds), 3 key facts, why it mattered, CTA.
Total spoken length: 45–60 seconds.

Return ONLY a valid JSON object with these exact keys:
{
  "hook": "Gripping 1–2 sentence opener referencing the date and event",
  "facts": ["Fact 1 (one sentence)", "Fact 2 (one sentence)", "Fact 3 (one sentence)"],
  "whyItMatters": "One paragraph explaining lasting significance (2–3 sentences)",
  "cta": "Short call-to-action (one sentence, e.g. Follow for daily history)",
  "title": "YouTube title (max 60 chars, includes year)",
  "description": "YouTube description (3–4 sentences, includes hashtags at end)",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "thumbnailText": "2–4 words for thumbnail overlay"
}`;

async function writeScript(dateStr) {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY not set. Copy .env.example to .env and add your key.");
  }

  const eventsFile = path.join("outputs", "events", `${dateStr}.json`);
  if (!fs.existsSync(eventsFile)) {
    throw new Error(`Events file not found: ${eventsFile}. Run fetch-events.js first.`);
  }

  const { events } = JSON.parse(fs.readFileSync(eventsFile, "utf8"));
  const topEvent = events[0];

  console.log(`Writing script for: ${topEvent.year} — ${topEvent.text.slice(0, 80)}…`);

  const client = new Anthropic();

  const [year, month, day] = dateStr.split("-");
  const displayDate = new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `Write a YouTube Shorts script for this historical event.\n\nDate: ${displayDate}\nYear: ${topEvent.year}\nEvent: ${topEvent.text}\n\nReturn only the JSON object.`,
      },
    ],
  });

  const raw = message.content[0].text;
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error(`Claude did not return valid JSON. Response:\n${raw}`);
  }

  const scriptData = JSON.parse(jsonMatch[0]);
  scriptData.date = dateStr;
  scriptData.displayDate = displayDate;
  scriptData.eventYear = topEvent.year;
  scriptData.eventText = topEvent.text;

  const outDir = path.join("outputs", "scripts");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${dateStr}.json`);
  fs.writeFileSync(outFile, JSON.stringify(scriptData, null, 2));

  console.log(`Script saved → ${outFile}`);
  return scriptData;
}

if (require.main === module) {
  const dateArg = process.argv[2];
  if (!dateArg) {
    console.error("Usage: node scripts/write-script.js <YYYY-MM-DD>");
    process.exit(1);
  }
  writeScript(dateArg).catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = { writeScript };
