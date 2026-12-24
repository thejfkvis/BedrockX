const { Authflow, Titles } = require("prismarine-auth");
const { Relay } = require("../../../index");
const { getDestination } = require("../common/util");

async function createRelay(destination) {
    const destinationData = await getDestination(destination);
    const authflow = new Authflow(undefined, "./auth", {
        flow: "sisu",
        authTitle: Titles.MinecraftIOS,
        deviceType: "iOS",
    }, (data) => {
        console.log(`${data.message}`);
    });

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
        version: destinationData.version ?? "1.26.70",
        authflow,
        motd: {
            motd: "BedrockX",
            levelName: "BedrockX",
        },
        omitParseErrors: false,
        protocolVersion: destinationData.protocolVersion ?? 2259,
        compressionAlgorithm: "deflate",
        compressionLevel: 7,
        compressionThreshold: 512,
        transport: "NETHERNET",
        destination: destinationData
    });

    relay.on("connect", (player) => {
        console.log("Player connected");

        player.on("clientbound", ({ Name, Params, TargetId }) => {
            //console.log(Name, Params, TargetId, "clientbound");
        });

        player.on("serverbound", ({ Name, Params, SenderId }) => {
            //console.log(Name, Params, SenderId, "serverbound");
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
