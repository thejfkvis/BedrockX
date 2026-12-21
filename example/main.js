const prompt = require("prompt-sync")();

const RealmAPI = require("./src/classes/Realm");
const { WorldAPI } = require("./src/classes/World");
const createInstance = require("./src/client/RealmInstance.js");
const createWorldInstance = require("./src/client/WorldInstance.js")
const { createRelay } = require("./src/relay/realmRelay.js");
const { createWorldRelay } = require("./src/relay/worldRelay.js")

/*Modes for Realm or World Connection
- 0 = Realms
- 1 = Friends Worlds
*/ 
const conMode = 1;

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

            switch (realmIP.networkProtocol) {
                case "DEFAULT":
                    realm.ip = realmIP.address.substring(0, realmIP.address.indexOf(':'));
                    realm.port = Number(realmIP.address.substring(realmIP.address.indexOf(':') + 1));
                    break
                case "NETHERNET":
                case "NETHERNET_JSONRPC":
                    realm.networkId = realmIP.address;
                    break;
            }

            realm.transport = realmIP.networkProtocol;

            // Change to createRelay if you want to use a relay, otherwise, keep createInstance
            createInstance(realm, RAPI);
            break;
        case 1:
            const api = new WorldAPI()

            await api.authorization()

            console.log(`Signed in: ${await api.selfXuid()}`);

            const worlds = await api.listFriendWorlds();
            if (!worlds.length) throw new Error("No Friends worlds found")
            console.log(`${"-".repeat(35)}\n`,worlds.map((w, i) => `${i + 1}. ${w.owner ?? w.ownerXuid ?? "Unknown"} : ${w.name ?? "World"}`).join("\n"), `\n${"-".repeat(35)}`);
            const input = prompt("--> Select a Number: ").trim();
            const world = /^\d+$/.test(input) ? worlds[Number(input) - 1] : await api.resolve(input);

            if (!world) console.log("--> World Not Found!");
            if (!world.nethernet) throw new Error("World doesnt use NetherNet!");
            if (world.networkId === undefined) throw new Error("No NetherNet ID")
            
            console.log(`--> Attempting to Join ${world.name ?? "World"}...`);
            // Change to createRelay if you want to use a relay, otherwise, keep createInstance
            await createWorldInstance(world, api);
            break;
        default:
            throw new Error("Invalid Connection Mode")
    }
})();