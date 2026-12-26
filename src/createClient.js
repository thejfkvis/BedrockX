const { Client } = require('./client')

function createClient(options) {
    const client = new Client({ port: 7551, ...options, delayedInit: true })

    client.once('connect_allowed', () => connect(client))
    client.init().catch((err) => {
        if (client._closed) return
        client.listenerCount('error') ? client.emit('error', err) : console.error(err)
    })

    return client
}

async function connect(client) {
    client.once("ResourcePacksInfo", (p)=> {
        client.write("ResourcePackClientResponse", {
            Response: "ResourcePackStackFinished",
            ResponseType: "ResourcePackStackFinished"
        })

        client.write("RequestChunkRadius", { ChunkRadius: 16, MaxChunkRadius: 8 });
    })
    
    client.connect()
}

module.exports = { createClient }