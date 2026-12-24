const { createClient } = require("../../../index");
const { Authflow, Titles } = require("prismarine-auth");
const { getDestination } = require("../common/util");
const version = require("../../../src/protocol/version.json");

async function createInstance(destination) {
    const destinationData = await getDestination(destination);

    const options = {
        host: destinationData.host,
        port: destinationData.port,
        scheme: destinationData.scheme,
        profilesFolder: "./auth",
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
        transport: destinationData.transport,
        networkId: destinationData.networkId,
        remoteIds: destinationData.remoteIds,
        nonce: destinationData.nonce,
        verifyServerIdentity: true,
        skinData: {},
    };

    const instance = createClient(options);
    console.log(`Connecting to ${destinationData.name ?? destinationData.host ?? destinationData.networkId}`);

    let released = false;
    const releaseDestination = async () => {
        if (released) return;
        released = true;
        await destinationData.release?.();
    };

    instance.on("Kick", async (data) => {
        console.log(JSON.stringify(data));
        await releaseDestination();
    });

    instance.on("PlayStatus", async (data) => {
        switch (data.Status) {
            case "LoginSuccess":
                console.log("Connected");
                break;
            case "PlayerSpawn":
                instance.write("ServerboundLoadingScreen", {
                    LoadingScreenPacketType: 1
                });

                instance.write("ServerboundLoadingScreen", {
                    LoadingScreenPacketType: 2
                });
                break;
        }
    });

    instance.on("StartGame", () => {
        console.log("Spawned");
    });

    instance.on("Text", async (p) => {
        console.log(p)
    })

    instance.on("error", (error) => {
        console.log(error);
    });

    instance.on("close", async () => {
        await releaseDestination();
    });

    return instance;
}

module.exports = { createInstance };
