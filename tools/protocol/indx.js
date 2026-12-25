const config = { output: "./src/protocol/protocol.json", version: "./src/protocol/version.json" }

const { existsSync, readFileSync, writeFileSync } = require("fs")
const { fetchProto, fetchVersion } = require("./fetch.js")
const { convert } = require("./convertr.js")
const updateVersion = require("./update-version.js")

function readVersion() {
  if (!existsSync(config.version)) return {}
  return JSON.parse(readFileSync(config.version, "utf8"))
}

async function main() {
  const old = readVersion()
  const latest = await fetchVersion()

  const force = process.argv.includes("--force");
  console.log(process.argv)

  if (old.gameVersion === latest.gameVersion && old.protocolVersion === latest.protocolVersion && !force) {
    return console.log(`Skipped Building Protocol and Types: ${latest.gameVersion} : ${old.gameVersion}`)
  }

  const docs = await fetchProto()
  const output = convert(docs)

  writeFileSync(config.output, JSON.stringify(output, null, 2))
  console.log(`\nBuild protocol to ${config.output}`)

  await updateVersion()
}

main()