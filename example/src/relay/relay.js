process.env.DEBUG = "bedrockx";

const { Authflow, Titles } = require("prismarine-auth");
const { Relay } = require("../../../");
const { getDestination } = require("../common/util");
const { v4fast } = require("uuid-1345");

const version = require("../../../src/protocol/version.json");

async function createRelay(destination) {
    const destinationData = await getDestination(destination);

    const relay = new Relay({
        host: "0.0.0.0",
        port: 12345,
        http: true,
        lan: true,
        profilesFolder: "./auth",
        ConfigsFolder: "./auth",
        authTitle: Titles.MinecraftIOS,
        deviceType: "iOS",
        flow: "sisu",
        protocolVersion: destinationData.protocolVersion ?? version.protocolVersion,
        version: destinationData.version ?? version.gameVersion,
        authflow: new Authflow(undefined, "./auth", {
            flow: "sisu",
            authTitle: Titles.MinecraftIOS,
            deviceType: "iOS",
        }, (data) => {
            console.log(`${data.message}`);
        }),
        motd: {
            motd: "BedrockX",
            levelName: "BedrockX",
        },
        omitParseErrors: false,
        compressionAlgorithm: "deflate",
        compressionLevel: 7,
        compressionThreshold: 512,
        transport: "NETHERNET",
        destination: destinationData,
        skinData: {
            DeviceOS: 2,
            DeviceId: v4fast().replace(/-/g, '').toUpperCase()
        }
    });

    relay.on("connect", (player) => {
        console.log("Player connected");

        player.on("clientbound", ({ Name, Params, TargetId }, des) => {
            // console.log(Name, Params, TargetId, "clientbound");
        });

        player.on("serverbound", ({ Name, Params, SenderId }, des) => {
            // console.log(Name, Params, SenderId, "serverbound");
        });

        player.on("error", (error) => {
            console.log(error);
        });
    });

    relay.on("close", async () => {
        await destinationData.release?.();
    });

    console.log(`Relay started on ${relay.options.host}:${relay.options.port}`);
    relay.listen();

    return relay;
}

module.exports = { createRelay };
