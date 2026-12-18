const { BDSSignaling } = require("../../../src/bds/signaling");

class ServerAPI {
    constructor() {}

    async probe(host, port) {
        let lastError;
        for (const scheme of ["http", "https"]) {
            try {
                const info = await new BDSSignaling({ baseUrl: `${scheme}://${host}:${port}`, timeout: 8000 }).connect();
                return { scheme, info, reachable: true };
            } catch (error) {
                lastError = error;
            }
        }

        return { scheme: "http", info: null, reachable: false, error: lastError?.cause?.code || lastError?.message || "no answer" };
    }

    async resolve(host, port) {
        const { scheme, info, reachable, error } = await this.probe(host, port);

        return {
            reachable,
            error,
            info,
            name: info?.motd || info?.serverName || info?.name || info?.levelName || `${host}:${port}`,
            destination: { transport: "NETHERNET_BDS", host, port, scheme }
        };
    }
}

module.exports = ServerAPI;