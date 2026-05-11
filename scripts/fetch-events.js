"use strict";
// Fetches historical events from the Wikipedia "On This Day" API.
// Usage: node scripts/fetch-events.js <YYYY-MM-DD>
// Saves: outputs/events/<date>.json

const fs = require("fs");
const path = require("path");

async function fetchEvents(dateStr) {
  const [, month, day] = dateStr.split("-");
  if (!month || !day) {
    console.error("Usage: node scripts/fetch-events.js <YYYY-MM-DD>");
    process.exit(1);
  }

  const url = `https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${parseInt(month, 10)}/${parseInt(day, 10)}`;
  console.log(`Fetching events from Wikipedia for ${day}/${month}…`);

  const res = await fetch(url, {
    headers: { "User-Agent": "OnThisDayHistoryChannel/1.0" },
  });

  if (!res.ok) {
    throw new Error(`Wikipedia API returned ${res.status}: ${res.statusText}`);
  }

  const data = await res.json();

  // Score events by recency of Wikipedia pages (more pages = more significant)
  const scored = data.events.map((e) => ({
    year: e.year,
    text: e.text,
    pageCount: e.pages ? e.pages.length : 0,
  }));

  // Sort: prefer events with more Wikipedia pages (proxy for significance)
  scored.sort((a, b) => b.pageCount - a.pageCount);

  const top5 = scored.slice(0, 5);

  const outDir = path.join("outputs", "events");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `${dateStr}.json`);
  fs.writeFileSync(outFile, JSON.stringify({ date: dateStr, events: top5 }, null, 2));

  console.log(`Saved ${top5.length} events → ${outFile}`);
  return top5;
}

if (require.main === module) {
  const dateArg = process.argv[2];
  if (!dateArg) {
    console.error("Usage: node scripts/fetch-events.js <YYYY-MM-DD>");
    process.exit(1);
  }
  fetchEvents(dateArg).catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}

module.exports = { fetchEvents };
