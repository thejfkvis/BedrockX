const { destinationFor } = require("./World")

async function getDestination(input) {
    let destination = input

    if (input?.WAPI && input?.world) {
        destination = destinationFor(input.WAPI, input.world)
    } else if (typeof input?.getDestination === "function") {
        destination = await input.getDestination()
    } else {
        destination = input?.destination ?? input
    }

    const prepared = typeof destination?.prepare === "function"
        ? await destination.prepare()
        : {}

    const transport = String(destination?.transport || destination?.networkProtocol || "NETHERNET").toUpperCase()
    let host = destination?.host
    let port = destination?.port
    const networkId = destination?.networkId ?? destination?.address

    if ((transport === "DEFAULT" || transport === "DEFAULT_BEDROCK") && (!host || !port) && typeof networkId === "string") {
        const separator = networkId.lastIndexOf(":")
        if (separator > 0) {
            host ??= networkId.slice(0, separator)
            port ??= Number(networkId.slice(separator + 1))
        }
    }

    return {
        ...destination,
        ...prepared,
        transport,
        host,
        port,
        networkId,
        scheme: destination?.scheme || "http",
        release: typeof destination?.release === "function" ? destination.release.bind(destination) : undefined,
    }
}

module.exports = { getDestination }
