const { createClient } = require("../../../index");
const { Authflow, Titles } = require("prismarine-auth");
const { destinationFor } = require("../classes/World");

async function createWorldInstance(world, WAPI) {
    const name = world.name || world.hostName || "World";
    const destination = destinationFor(WAPI, world);
    const extra = await destination.prepare();

    const options = {
        profilesFolder: "./auth",
        authTitle: Titles.MinecraftIOS,
        deviceType: "iOS",
        flow: "sisu",
        protocolVersion: extra.protocolVersion ?? 2259,
        version: extra.version,
        authflow: new Authflow(undefined, "./auth", {
            flow: "sisu",
            authTitle: Titles.MinecraftIOS,
            deviceType: "iOS",
        }, (data) => {
            console.log(`${data.message}`);
        }),
        transport: destination.transport,
        networkId: destination.networkId,
        remoteIds: destination.remoteIds,
        nonce: extra.nonce,
        skinData: {}
    };

    const instance = createClient(options);
    console.log(`Connecting to ${name}`);

    let wasKicked = false;
    instance.disconnect = () => {
        wasKicked = true;

        instance._disconnect();
    };

    instance.on("kick", async (data) => {
        wasKicked = true;

        console.log(`${JSON.stringify(data)}`);

        await destination.release();
    });

    instance.on("error", (error) => {
        if (wasKicked) return;

        console.log(error)

        instance.emit("kick", { message: String(error) });
    });

    instance.on("close", () => {
        if (wasKicked) return;

        instance.emit("kick", { message: "Lost connection" });
    });

    instance.on("play_status", async (data) => {
        switch (data.status) {
            case 'login_success':
                console.log(`Connected to ${name}`);
                break;
            case 'player_spawn':
                instance.write("serverbound_loading_screen", {
                    type: 1
                });

                instance.write("serverbound_loading_screen", {
                    type: 2
                });
                break;
        }
    });

    instance.on("start_game", () => {
        console.log(`Spawned into ${name}`);
    })
}

module.exports = createWorldInstance;