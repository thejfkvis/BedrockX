const fs = require("fs")
const { fetchVersion } = require("./fetch")

async function updateVersion() {
  const version = await fetchVersion();
  fs.writeFileSync("src/protocol/version.json", `${JSON.stringify(version, null, 2)}\n`)
  console.log(`\Protool version updated too ${version.gameVersion } (${version.protocolVersion})`);
}

module.exports = updateVersion;
