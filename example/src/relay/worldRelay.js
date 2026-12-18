const { Authflow, Titles } = require("prismarine-auth");

const Player = require("./player");
const localIp = require("ip").address();

const { Relay } = require("../../../index");
const { destinationFor } = require("../classes/World");

async function createWorldRelay(world, WAPI) {
    const relay = new Relay({
        host: localIp,
        // The port to start the relay at
        port: 12345,
        profilesFolder: "./auth",
        authTitle: Titles.MinecraftIOS,
        deviceType: "iOS",
        flow: "sisu",
        authflow: new Authflow(undefined, "./auth", {
            flow: "sisu",
            authTitle: Titles.MinecraftIOS,
            deviceType: "iOS",
        }, (data) => {
            console.log(`${data.message}`);
        }),
        omitParseErrors: false,
        protocolVersion: 2259,
        compressionAlgorithm: "deflate",
        compressionLevel: 7,
        compressionThreshold: 512,
        destination: destinationFor(WAPI, world)
    });

    console.log(`Relay started on ${localIp}:${relay.options.port}`)
    relay.listen();

    relay.on("connect", async (player) => {
        console.log("Player connected");

        new Player(player);
    });
}

module.exports = { createWorldRelay }