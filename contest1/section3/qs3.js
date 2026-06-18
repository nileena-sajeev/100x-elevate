const fs = require("fs");
const data = fs.readFileSync("events.txt", "utf8").split("\n");
let counts = {};
for (let i = 0; i < data.length; i++) {
    let event = data[i].trim();
    if (event) {
        if (counts[event]) {
            counts[event]++;
        } else {
            counts[event] = 1;
        }
    }
}
let summary = "";
for (let event in counts) {
    summary += event + ": " + counts[event] + "\n";
}
fs.writeFileSync("analytics.txt", summary);
console.log("Analytics file created.");