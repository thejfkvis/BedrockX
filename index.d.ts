import EventEmitter from 'events'
import { Authflow, ServerDeviceCodeResponse } from 'prismarine-auth'
import type { Client as ClientType, Events } from './types/client'
import type { Relay as RelayType } from './types/relay'
import type { ServerBoundPacketName } from './types/packet_names'
import type { PacketOf } from './types/packets'
import versionConfig = require("./src/protocol/version.json")

export type Version = typeof versionConfig.gameVersion

export interface Options {
    // The version of Minecraft Bedrock Edition. Defaults are maintained in src/protocol/version.json.
    version: Version,
    // IP address of the server to connect to
    host: string,
    // Port number of the server to connect to
    port: number,
    // Transport protocol to use
    protocol: 'NETHERNET' | 'NETHERNET_JSONRPC' | 'NETHERNET_LAN' | 'NETHERNET_BDS',
    // If using NETHERNET | NETHERNET_JSONRPC protocol, you must provide a networkId
    networkId?: string | bigint,
    // Compression level (0-9, default: 7)
    compressionLevel?: number,
    // The Minecraft Protocol Version to use.
    protocolVersion?: number
}

export interface ClientOptions extends Options {
    // Username field, used for prismarine-auth
    username?: string,
    // Authflow to authenticate the user
    authflow: Authflow,
    // AuthTitles to specify the title to authenticate with, default is MinecraftNintendoSwitch
    authTitle?: String,
    // Profiles folder to store cached profiles, default is .minecraft
    profilesFolder?: string
    // Called when microsoft authorization is needed when not provided it will the information log to the console instead
    onMsaCode?: (code: ServerDeviceCodeResponse) => void,
    // Skin Data
    skinData: Object
}

export class Connection extends EventEmitter {
    // send a packet to the server
    write<N extends ServerBoundPacketName>(name: N, params: PacketOf<N>): void
    write<N extends ServerBoundPacketName>(name: `serverbound_${N}`, params: PacketOf<N>): void
    // sends a buffer to the server
    sendBuffer(buffer: Buffer): void
}

export interface Client extends ClientType {
    // Connect to server
    connect(): Promise<void>
    // Disconnect from the Server
    disconnect(reason?: string): void
    // Close the client
    close(): void
    sendBuffer(buffer: Buffer): void

    off<E extends keyof Events>(event: E, listener: (data: Events[E]) => void): void
    once<E extends keyof Events>(event: E, listener: (data: Events[E]) => void): void
}

export const Client: {
    new (options: ClientOptions): Client
}

export interface Relay extends RelayType {}

export const Relay: {
    new (options: Record<string, unknown>): Relay
}

export function createClient(options: ClientOptions): Client
