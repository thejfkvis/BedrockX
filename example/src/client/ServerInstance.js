const { createClient } = require("../../../index");
const { Authflow, Titles } = require("prismarine-auth");

async function createServerInstance(server) {
    const { destination } = server;

    const options = {
        host: destination.host,
        port: destination.port,
        scheme: destination.scheme,
        profilesFolder: "./auth",
        authTitle: Titles.MinecraftIOS,
        deviceType: "iOS",
        flow: "sisu",
        protocolVersion: 2259,
        authflow: new Authflow(undefined, "./auth", {
            flow: "sisu",
            authTitle: Titles.MinecraftIOS,
            deviceType: "iOS",
        }, (data) => {
            console.log(`${data.message}`);
        }),
        transport: destination.transport,
        verifyServerIdentity: true,
        skinData: {}
    };

    const instance = createClient(options);
    console.log(`Connecting to ${server.name}`);

    let wasKicked = false;
    instance.disconnect = () => {
        wasKicked = true;

        instance._disconnect();
    };

    instance.on("kick", async (data) => {
        wasKicked = true;

        console.log(`${JSON.stringify(data)}`);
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
                console.log(`Connected to ${server.name}`);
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
        console.log(`Spawned into ${server.name}`);
    })
}

module.exports = createServerInstance;