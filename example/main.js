const prompt = require("prompt-sync")();

const RealmAPI = require("./src/classes/Realm");
const { WorldAPI } = require("./src/classes/World");
const ServerAPI = require("./src/classes/Server");

const createInstance = require("./src/client/RealmInstance.js");
const createLANInstance = require("./src/client/LanInstance.js")
const createWorldInstance = require("./src/client/WorldInstance.js")
const createServerInstance = require("./src/client/ServerInstance.js")

const { createRelay } = require("./src/relay/realmRelay.js");
const { createWorldRelay } = require("./src/relay/worldRelay.js");
const { createServerRelay } = require("./src/relay/serverRelay.js")

/*
    Modes for Realm or World Connection
    - 0 = Realms
    - 1 = Friends Worlds
    - 2 = Servers
    - 3 = LAN
*/
const conMode = 0;

(async () => {
    switch (conMode) {
        case 0:
            let RAPI = new RealmAPI();
            await RAPI.init();

            let realms = await RAPI.getRealms(RAPI.xuid);
            realms = realms.filter(realm => !realm.expired && realm.state !== "CLOSED").sort((a, b) => a.id - b.id);

            let realm = {};

            console.log(`${"-".repeat(35)}\n`, realms.map((realm, i) => `-> ${i + 1}. ${realm.name}`).join("\n"), `\n${"-".repeat(35)}`);

            const selection = Number(prompt("--> Select a number: "));

            if (selection < 10000) realm = realms[selection - 1];

            if (!realm) {
                console.log(`---> Invalid choice`);
                process.exit(1);
            }

            const realmIP = await RAPI.getRealmIP(realm.id);

            realm.networkId = realmIP.address;
            realm.transport = realmIP.networkProtocol;

            console.log(`--> Starting for ${realm.name}`)
            // Change to createRelay if you want to use a relay, otherwise, keep createInstance
            createInstance(realm, RAPI);
            break;
        case 1:
            const WAPI = new WorldAPI()
            await WAPI.authorization()

            console.log(`Signed in: ${await WAPI.selfXuid()}`);

            const worlds = await WAPI.listFriendWorlds();
            if (!worlds.length) throw new Error("No Friends worlds found")

            console.log(`${"-".repeat(35)}\n`, worlds.map((w, i) => `${i + 1}. ${w.owner ?? w.ownerXuid ?? "Unknown"} : ${w.name ?? "World"}`).join("\n"), `\n${"-".repeat(35)}`);

            const input = prompt("--> Select a Number: ").trim();
            const world = /^\d+$/.test(input) ? worlds[Number(input) - 1] : await WAPI.resolve(input);
            if (!world) console.log("--> World Not Found!");

            if (!world.nethernet) throw new Error("World doesnt use NetherNet!");
            if (world.networkId === undefined) throw new Error("No NetherNet ID")

            console.log(`--> Starting for ${world.name ?? "World"}...`);
            // Change to createWorldRelay if you want to use a relay, otherwise, keep createWorldInstance
            createWorldInstance(world, WAPI);
            break;
        case 2: {
            const SAPI = new ServerAPI();

            let host = "127.0.0.1" // Change to the Host / IP of the Server
            const port = 19132; // Change to the Port of the Server

            const server = await SAPI.resolve(host, port)

            if (!server.reachable) throw new Error(`Server not reachable`, server)
            if (server.error) throw new Error(`Server threw Error`, server.error)
            if (!server.destination?.host || !server.destination?.port || !server.destination?.scheme || !server.destination.transport) throw new Error(`Missing Destination fields`)

            console.log(`--> Starting for ${server.name}`)
            // Change to createServerRelay if you want to use a relay otherwise, keep createServerInstance
            createServerInstance(server)
            break;
        }
        case 3: {
            let host = "127.0.0.1" // IP of the Device on your Network
            const port = 7551; // Always 7551

            createLANInstance(host, port)
            break;
        }
        default:
            throw new Error("Invalid Connection Mode")
    }
})();