const fs = require("node:fs")
const zlib = require("node:zlib")

//repo config
const repo = "EndstoneMC/protocol-docs";
const cacheRoot = "updater/cache";

function sortBranches(branches) {
  const candidates = []

  for (const branch of branches) {
    const match = /^r(\d+)_u(\d+)$/.exec(branch.name)
    if (!match) continue

    candidates.push({ name: branch.name, major: Number(match[1]), minor: Number(match[2]) })
  }

  candidates.sort((a, b) => b.major - a.major || b.minor - a.minor)

  return candidates.map(candidate => candidate.name);
}

async function latestBranch() {
  const response = await fetch(`https://api.github.com/repos/${repo}/branches?per_page=100`)
  if (!response.ok) throw new Error(response.status)

  const branches = await response.json();
  const candidates = sortBranches(branches)

  for (const branch of candidates) {
    const readmeResponse = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/README.md`)
    if (readmeResponse.status === 404) continue

    if (!readmeResponse.ok) throw new Error(readmeResponse.status)

    const readme = await readmeResponse.text()
    const version = /^\s*-\s*\*\*Minecraft Version:\*\*.*\(([^)]+)\)/mi.exec(readme)
    if (version && version[1].toLowerCase() === "stable") return branch
  }

  throw new Error("No Stable Branch found")
}

async function fetchVersion() {
  const branch = await latestBranch();

  const response = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/README.md`)

  if (!response.ok) throw new Error(response.status);

  const readme = await response.text();

  const gameVersion = /^\s*-\s*\*\*Minecraft Version:\*\*\s*([\d.]+)\s*\(stable\)/mi.exec(readme)
  const protocolVersion = /^\s*-\s*\*\*Network Version:\*\*\s*(\d+)/mi.exec(readme)
  
  if (!gameVersion || !protocolVersion) throw new Error("Version cant be found from Readme")

  return {
    gameVersion: gameVersion[1].split(".").slice(0, 3).join("."),
    protocolVersion: Number(protocolVersion[1])
  }
}

function untar(buffer, outputDir) {
  let offset = 0;

  while (offset + 512 <= buffer.length) {
    const header = buffer.slice(offset, offset + 512)
    if (header.every(byte => byte === 0)) break

    let nameEnd = header.indexOf(0)
    if (nameEnd < 0) nameEnd = 100
    const name = header.slice(0, nameEnd).toString("utf8")
    const prefixEnd = header.indexOf(0, 345);
    const prefix = prefixEnd > 345 ? header.slice(345, prefixEnd).toString("utf8") : ""
    const fullName = prefix ? `${prefix}/${name}` : name
    const sizeRaw = header.slice(124, 136).toString("utf8").replace(/\0.*$/, "").trim()
    const size = parseInt(sizeRaw, 8) || 0
    const typeFlag = header[156] ? String.fromCharCode(header[156]) : "0"
    const dataStart = offset + 512;
    const dataEnd = dataStart + size;

    if (typeFlag === "0" || typeFlag === "\0") {
      const slash = fullName.indexOf("/");
      const relative = slash >= 0 ? fullName.slice(slash + 1) : fullName;
      const target = `${outputDir}/${relative}`;
      const lastSlash = target.lastIndexOf("/")

      if (lastSlash > 0) {
        fs.mkdirSync(target.slice(0, lastSlash), { recursive: true})
      }

      fs.writeFileSync(target, buffer.slice(dataStart, dataEnd));
    }

    offset = dataStart + Math.ceil(size / 512) * 512
  }
}

async function download(branch) {
  const directory = `${cacheRoot}/${branch}`
  if (fs.existsSync(directory)) return directory

  fs.mkdirSync(cacheRoot, { recursive: true })

  const response = await fetch(`https://codeload.github.com/${repo}/tar.gz/refs/heads/${branch}`);
  if (!response.ok) throw new Error(response.status)

  const ziped = Buffer.from(await response.arrayBuffer());
  const raw = zlib.gunzipSync(ziped)

  fs.mkdirSync(directory, { recursive: true })
  untar(raw, directory)
  return directory;
}

function loadDirJSON(directory) {
  const result = {};

  for (const file of fs.readdirSync(directory)) {
    if (!file.endsWith(".json")) continue;

    const parsed = JSON.parse(fs.readFileSync(`${directory}/${file}`, "utf8"))
    result[parsed.name || file.replace(/\.json$/, "")] = parsed
  }
  
  return result;
}

async function fetchProto() {
  const branch = await latestBranch()
  const directory = await download(branch);

  return { 
    branch, packets: loadDirJSON(`${directory}/packets`),
    types: loadDirJSON(`${directory}/types`), enums: loadDirJSON(`${directory}/enums`),
  }
}

module.exports = { fetchProto, fetchVersion }