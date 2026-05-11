const month = process.argv[2];
const day = process.argv[3];

if (!month || !day) {
  console.log("Usage: node scripts/fetch-events.js <month> <day>");
  process.exit(1);
}

const url = `https://today.zenquotes.io/api/${month}/${day}`;
console.log(url);