const fs = require("fs");
const path = require("path");

const topic = process.argv[2] || "On This Day";

const output = {
  title: `${topic} History Video`,
  description: "Generated video package.",
  tags: ["on this day", "history", "facts"],
  thumbnailText: "ON THIS DAY"
};

fs.mkdirSync(path.join("outputs"), { recursive: true });
fs.writeFileSync(
  path.join("outputs", "video-package.json"),
  JSON.stringify(output, null, 2)
);

console.log("Created outputs/video-package.json");