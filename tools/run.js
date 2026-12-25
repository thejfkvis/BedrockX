const { execFileSync } = require("child_process");

const scripts = process.argv.slice(2).filter(arg => !arg.startsWith("--"));
const args = process.argv.slice(2)
    .filter(arg=> arg.startsWith("--"))

for (const script of scripts) {
  console.log(`${script} with`, args);
  execFileSync("node", [script, ...args],{ stdio: "inherit" })
}