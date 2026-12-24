const config = { output: "./src/protocol/protocol.json" }

const { writeFileSync } = require("node:fs")
const { fetchProto } = require("./fetch.js")
const { convert } = require("./convertr.js")
const updateVersion = require("./update-version.js")

async function main() {
  const docs = await fetchProto()
  const output = convert(docs)

  writeFileSync(config.output, JSON.stringify(output, null, 2))

  console.log(`\nBuild protocol to ${config.output}`)
  updateVersion()
}

main()