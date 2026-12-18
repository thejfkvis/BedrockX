const { Authflow, Titles } = require("prismarine-auth");

const Player = require("./player");
const localIp = require("ip").address();

const { Relay } = require("../../../index");

async function createServerRelay(server) {
    const { destination } = server;
    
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
        verifyServerIdentity: true,
        destination: {
            host: destination.host,
            port: destination.port,
            scheme: destination.scheme,
            transport: destination.transport
        }
    });

    console.log(`Relay started on ${localIp}:${relay.options.port}`)
    relay.listen();

    relay.on("connect", async (player) => {
        console.log("Player connected");

        new Player(player);
    });
}

module.exports = { createServerRelay }