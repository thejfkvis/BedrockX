import EventEmitter from 'events'
import type { KeyObject } from 'crypto'
import { Authflow, ServerDeviceCodeResponse } from 'prismarine-auth'
import type { Client as ClientType, Events } from './types/client'
import type { Relay as RelayType } from './types/relay'
import type { PacketName } from './types/packet_names'
import type { AnyPacket, PacketOf } from './types/packets'
import versionConfig = require("./src/protocol/version.json")

export type Version = typeof versionConfig.gameVersion

/** Transport protocol used by a client or relay destination. */
export type Transport = 'NETHERNET' | 'NETHERNET_JSONRPC' | 'NETHERNET_LAN' | 'NETHERNET_BDS'

/** Compression algorithm supported by a server. */
export type CompressionAlgorithm = 'none' | 'snappy' | 'deflate'

/** Connection status values used by clients and players. */
export type ClientStatus = 0 | 1 | 2 | 3 | 4

export interface SkinAnimation {
    // Number of frames in the Image data.
    Frames: number
    Image: string
    ImageHeight: number
    ImageWidth: number
    // 0 = None, 1 = Face animation, 2 = 32x32 body animation, 3 = 128x128 body animation.
    Type: 0 | 1 | 2 | 3 | number
    // 0 = Linear, 1 = Blinking.
    AnimationExpression: 0 | 1 | number
}

export interface PersonaPiece {
    IsDefault: boolean
    PackId: string
    PieceId: string
    // For example 'persona_hair', 'persona_eyes' or 'persona_top'.
    PieceType: string
    ProductId: string
}

export interface PersonaPieceTintColour {
    Colors: [string, string, string, string]
    PieceType: string
}

export interface SkinData {
    AnimatedImageData?: SkinAnimation[]
    ArmSize?: 'wide' | 'slim' | string
    CapeData?: string
    CapeId?: string
    CapeImageHeight?: number
    CapeImageWidth?: number
    CapeOnClassicSkin?: boolean
    ClientRandomId?: number
    CompatibleWithClientSideChunkGen?: boolean
    ClientEditorConnectionIntent?: number
    ClientIsEditorCapable?: boolean
    CurrentInputMode?: number
    DefaultInputMode?: number
    DeviceId?: string
    DeviceModel?: string
    DeviceOS?: number
    FilterProfanity?: boolean
    GameVersion?: string
    GraphicsMode?: number
    GuiScale?: number
    IsPartyLeader?: boolean
    LanguageCode?: string
    MaxViewDistance?: number
    // Memory tier from 0 (lowest) to 4 (highest).
    MemoryTier?: number
    // Nonce from the host for peer-to-peer worlds.
    Nonce?: string
    OverrideSkin?: boolean
    PartyId?: string
    PersonaPieces?: PersonaPiece[]
    PersonaSkin?: boolean
    PieceTintColors?: PersonaPieceTintColour[]
    PlatformOfflineId?: string
    PlatformOnlineId?: string
    PlatformType?: number
    PlatformUserId?: string
    PrimaryPlayFabId?: string
    PremiumSkin?: boolean
    ProfileHash?: string
    SelfSignedId?: string
    ServerAddress?: string
    SkinAnimationData?: string
    SkinColor?: string
    SkinData?: string
    SkinGeometryData?: string
    SkinGeometryDataEngineVersion?: string
    SkinId?: string
    SkinImageHeight?: number
    SkinImageWidth?: number
    SkinResourcePatch?: string
    ThirdPartyName?: string
    TrustedSkin?: boolean
    UIProfile?: number
    [key: string]: unknown
}

/** Token data received from the Minecraft services session. */
export interface TokenData {
    xid?: string
    xname?: string
    mid?: string
    PlayFabId?: string
    [key: string]: unknown
}

/** User data decoded from the identity token of a connecting player. */
export interface PlayerUserData {
    xid?: string
    identity?: string
    [key: string]: unknown
}

/** Player profile information. */
export interface PlayerProfile {
    name?: string
    id?: string
    [key: string]: unknown
}

/** Result of parsing a packet buffer. */
export interface ParsedPacket {
    canceled?: boolean
    modified?: boolean
    data: AnyPacket
    [key: string]: unknown
}

/** Packet wrapper emitted by a relay player. */
export type ClientboundPacket<K extends PacketName = PacketName> = K extends PacketName
    ? {
        TargetId?: number
        Name: K
        Params: PacketOf<K>
    }
    : never

export type ServerboundPacket<K extends PacketName = PacketName> = K extends PacketName
    ? {
        SenderId?: number
        Name: K
        Params: PacketOf<K>
    }
    : never

export type RelayPacket<K extends PacketName = PacketName> = ClientboundPacket<K> | ServerboundPacket<K>

/** Object passed to a packet listener on a Client. */
export type ClientPacket<K extends PacketName = PacketName> = K extends PacketName
    ? {
        TargetId: number
        Params: PacketOf<K>
    }
    : never

/** Object passed to a packet listener on a Server player. */
export type ServerPlayerPacket<K extends PacketName = PacketName> = K extends PacketName
    ? {
        SenderId: number
        Params: PacketOf<K>
    }
    : never

/** Events emitted by a connected Player. */
export type PlayerPacketEvents = {
    [K in PacketName]: [packet: ServerPlayerPacket<K>]
}

/** Events emitted by a Client for every received packet. */
export type ClientPacketEvents = {
    [K in PacketName]: [packet: ClientPacket<K>]
}

/** Events emitted by a RelayPlayer for every relayed packet. */
export type RelayPlayerPacketEvents = {
    clientbound: [packet: ClientboundPacket, des: ParsedPacket]
    serverbound: [packet: ServerboundPacket, des: ParsedPacket]
}

/** Packet payload with the packet name and its Params. */
export type TypedPacket<K extends PacketName = PacketName> = K extends PacketName
    ? {
        name: K
        params: PacketOf<K>
    }
    : never

/** Key pair generated for ECDH and login token signing. */
export interface KeyPair {
    publicKey: KeyObject
    privateKey: KeyObject
}

/** Low level transport connection owned by a server or player. */
export interface NethernetConnection {
    address: string
    close(): void
    sendReliable?(buffer: Buffer, immediate?: boolean): void
    [key: string]: unknown
}

/** Signalling object used by a server transport. */
export interface NethernetSignalling {
    credentials?: unknown
    connect?(): Promise<unknown> | unknown
    write?(signal: unknown): unknown
    destroy?(): unknown
    on(event: string, listener: (...args: any[]) => void): unknown
}

/** Options passed to the NetherNet server transport. */
export interface NethernetServerOptions {
    host?: string
    port?: number
    extraPorts?: number[]
    maxPlayers?: number
    signalling?: NethernetSignalling
    token?: string
    ecdhKeyPair?: KeyPair
    networkId?: string | bigint
}

/** NetherNet server transport instance. */
export interface NethernetServerTransport {
    readonly networkId: bigint
    nethernet: {
        networkId: bigint
        httpPorts: number[]
        [key: string]: unknown
    }
    signalling?: NethernetSignalling
    listen(): Promise<void> | void
    close(): void
    updateAdvertisement(): void
    [key: string]: unknown
}

/** NetherNet server advertisement stored on a server. */
export interface NethernetServerAdvertisement {
    version: number
    motd: string
    protocol: number
    gameVersion: string
    levelName: string
    playerCount: number
    playersMax: number
    gamemodeId: number
    isEditorWorld: boolean
    hardcore: boolean
    unknown1: number
    unknown2: number
    worldId: string
    transportLayer: number
    playersOnline: number
    toBuffer(): Buffer
}

export const NethernetServerAdvertisement: {
    new (options?: Partial<NethernetServerAdvertisement>): NethernetServerAdvertisement
    fromBuffer(buffer: Buffer): NethernetServerAdvertisement
}

export interface Options {
    // The version of Minecraft Bedrock Edition. Defaults are maintained in src/protocol/version.json.
    version: Version,
    // IP address of the server to connect to
    host: string,
    // Port number of the server to connect to
    port: number,
    // Transport protocol to use (alias used by the Client implementation)
    transport?: Transport,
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
    // Authflow to authenticate the user. Created automatically when omitted.
    authflow?: Authflow,
    // AuthTitles to specify the title to authenticate with, default is MinecraftNintendoSwitch
    authTitle?: string,
    // Auth flow used by prismarine-auth, for example 'msal' or 'sisu'
    flow?: string,
    // Device type used by prismarine-auth
    deviceType?: string,
    // Profiles folder to store cached profiles, default is .minecraft
    profilesFolder?: string,
    // Called when microsoft authorization is needed when not provided it will the information log to the console instead
    onMsaCode?: (code: ServerDeviceCodeResponse) => void,
    // Skin Data
    skinData?: SkinData,
    // Scheme used by the NETHERNET_BDS transport, default is 'http'
    scheme?: 'http' | 'https',
    // Verify the server identity for the NETHERNET_BDS transport, default is true
    verifyServerIdentity?: boolean,
    // Remote player ids used by the NETHERNET_JSONRPC transport
    remoteIds?: Array<string | bigint>,
    // Nonce added to the Login packet
    nonce?: string,
    // Delay client initialization until init() is called
    delayedInit?: boolean,
    // Skip automatic player initialization
    autoInitPlayer?: boolean,
    // Ignore sub client packet listeners
    disableTargetListeners?: boolean
}

/** Lifecycle events emitted by a Client. */
export interface ClientEvents {
    connect_allowed: []
    session: []
    status: [status: ClientStatus]
    error: [error: Error]
    close: [reason: string | undefined]
}

export class Connection extends EventEmitter {
    status: ClientStatus
    encryptionEnabled?: boolean
    compressionAlgorithm?: CompressionAlgorithm
    compressionLevel?: number
    compressionThreshold?: number
    compressionHeader?: number
    compressionReady?: boolean
    batchHeader?: number | null
    // send a packet to the server
    write<N extends PacketName>(name: N, params: PacketOf<N>, targetId?: number, senderId?: number): void
    write<N extends PacketName>(name: `serverbound_${N}`, params: PacketOf<N>, targetId?: number, senderId?: number): void
    // sends a buffer to the server
    sendBuffer(buffer: Buffer): void
    prepareBuffer(name: PacketName, params: Record<string, any>, targetId?: number, senderId?: number): Buffer
    parseBuffer(buffer: Buffer): { PacketId: number, TargetId: number, SenderId: number, Buffer: Buffer }
    createPacketId(packetId: number, targetId?: number, senderId?: number): number
    parsePacketId(packetId: number): { PacketId: number, TargetId: number, SenderId: number }
    readVarInt(buffer: Buffer): { value: number, bytesRead: number }
    encodeVarInt(value: number): Buffer
    sendMCPE(buffer: Buffer, immediate?: boolean): void
    startEncryption(iv: Buffer): void
    handle(buffer: Buffer): void
    readPacket(packet: Buffer): void
}

export interface Client extends ClientType {
    // Options passed when the client was created.
    options: ClientOptions
    // Current connection status.
    status: ClientStatus
    // Signed session token received from authentication.
    token?: string
    // Decoded session token data, including xuid, xname and mid.
    tokenData?: TokenData
    // Information returned by the server for the NETHERNET_BDS transport.
    serverInfo?: Record<string, any>
    // Low level NetherNet client connection.
    connection?: Record<string, any>
    // NetherNet signalling data, set to null after close().
    nethernet: Record<string, any> | null
    // Packet serializer and deserializer.
    serializer?: Record<string, any>
    deserializer?: Record<string, any>
    // Generated key pair and public key used for login.
    ecdhKeyPair?: KeyPair
    clientX509?: string
    privateKeyPEM?: string
    compressionAlgorithm?: CompressionAlgorithm
    compressionThreshold?: number
    compressionLevel?: number
    compressionHeader?: number
    // PlayFab id used in the login payload.
    PlayFabId?: string
    // Initialize authentication and the transport.
    init(): Promise<void>
    // Connect to server
    connect(): Promise<void>
    // Build and send the Login packet.
    sendLogin(): void
    // Disconnect from the Server
    disconnect(reason?: string): void
    // Close the client
    close(reason?: string): void
    sendBuffer(buffer: Buffer): void
    readPacket(packet: Buffer): void

    // Packet listeners. The data has TargetId and the packet Params.
    on<E extends keyof ClientPacketEvents>(event: E, listener: (data: ClientPacket<E>) => void): this
    on<E extends keyof ClientEvents>(event: E, listener: (...args: ClientEvents[E]) => void): this
    once<E extends keyof ClientPacketEvents>(event: E, listener: (data: ClientPacket<E>) => void): this
    once<E extends keyof ClientEvents>(event: E, listener: (...args: ClientEvents[E]) => void): this
    off<E extends keyof ClientPacketEvents>(event: E, listener: (data: ClientPacket<E>) => void): this
    off<E extends keyof ClientEvents>(event: E, listener: (...args: ClientEvents[E]) => void): this
}

export const Client: {
    new (options: ClientOptions): Client
}

/** Events emitted by a connected Player. */
export interface PlayerEvents {
    loggingIn: [body: { data: TypedPacket<'Login'> }]
    login: [data: { user: PlayerUserData }]
    join: []
    spawn: []
    status: [status: ClientStatus]
    close: [reason: string | undefined]
    error: [error: Error]
}

/** All events emitted by a connected Player. */
export type PlayerEventMap = PlayerEvents & {
    [K in Exclude<PacketName, keyof PlayerEvents>]: [packet: ServerPlayerPacket<K>]
}

/** A player connected to a Server or Relay. */
export interface Player extends Connection {
    // Server that owns this player.
    server: Server
    // Underlying transport connection.
    connection: NethernetConnection
    // Server options.
    options: ServerOptions
    // User data decoded from the login identity token.
    userData?: PlayerUserData
    // Skin data sent in the Login packet.
    skinData?: SkinData
    // Client version sent with the login packet.
    version?: Version
    // Shared secret derived during the handshake.
    secretKeyBytes?: Buffer
    // Return the decoded user data.
    getUserData(): PlayerUserData | undefined
    // Send NetworkSettings to the player.
    sendNetworkSettings(): void
    // Handle a Login packet.
    onLogin(packet: ParsedPacket): void
    // Finish the handshake and emit 'join'.
    onHandshake(): void
    // Send a PlayStatus and close the connection.
    sendDisconnectStatus(playStatus: number): void
    // Send a Disconnect packet and close the connection.
    disconnect(message?: string): void
    // Close the player connection.
    close(reason?: string): void
    readPacket(packet: Buffer): void

    // Packet listeners. The data has SenderId and the packet Params.
    on<E extends Exclude<keyof PlayerEventMap, keyof PlayerEvents>>(event: E, listener: (...args: PlayerEventMap[E]) => void): this
    on<E extends keyof PlayerEvents>(event: E, listener: (...args: PlayerEvents[E]) => void): this
    once<E extends Exclude<keyof PlayerEventMap, keyof PlayerEvents>>(event: E, listener: (...args: PlayerEventMap[E]) => void): this
    once<E extends keyof PlayerEvents>(event: E, listener: (...args: PlayerEvents[E]) => void): this
    off<E extends Exclude<keyof PlayerEventMap, keyof PlayerEvents>>(event: E, listener: (...args: PlayerEventMap[E]) => void): this
    off<E extends keyof PlayerEvents>(event: E, listener: (...args: PlayerEvents[E]) => void): this
}

/** Options passed when creating a Server. */
export interface ServerOptions {
    // Version advertised and used by the server.
    version?: Version
    // Protocol version advertised and used by the server.
    protocolVersion?: number
    // IP address the server listens on.
    host?: string
    // Port the server listens on.
    port?: number
    // Extra ports the server listens on.
    extraPorts?: number[]
    // Maximum number of players.
    maxPlayers?: number
    // Message of the day shown in the server list.
    motd?: string
    // Level name shown in the server list.
    levelName?: string
    // Compression settings.
    compressionAlgorithm?: CompressionAlgorithm
    compressionLevel?: number
    compressionThreshold?: number
    // Custom function that returns the server advertisement.
    advertisementFn?: () => NethernetServerAdvertisement
    // Signalling object used by the server transport.
    signalling?: NethernetSignalling
    // Token used for server identity assertions.
    token?: string
    // Key pair used for server identity assertions.
    ecdhKeyPair?: KeyPair
    // Network id of the server transport.
    networkId?: string | bigint
    // Ignore packets with a packet id of 1024 or more.
    disableTargetListeners?: boolean
}

/** Events emitted by a Server. */
export interface ServerEvents {
    connect: [player: Player]
    close: [reason: string]
    error: [error: Error]
}

/** A NetherNet server that accepts player connections. */
export interface Server extends EventEmitter {
    // Options passed when the server was created.
    options: ServerOptions
    // Advertisement sent in server discovery responses.
    advertisement: NethernetServerAdvertisement
    // Transport constructor used by this server.
    transportServer: new (options: NethernetServerOptions, server: Server) => NethernetServerTransport
    // Transport instance created by listen().
    transport?: NethernetServerTransport
    batchHeader: number | null
    disableEncryption: boolean
    serializer: Record<string, any>
    deserializer: Record<string, any>
    // Connected players keyed by transport address.
    clients: Record<string, Player>
    // Number of connected players.
    clientCount: number
    compressionAlgorithm?: CompressionAlgorithm
    compressionLevel?: number
    compressionThreshold?: number
    compressionHeader?: number
    // Interval that updates the advertisement.
    serverTimer?: ReturnType<typeof setInterval>
    // Set the compression algorithm and settings.
    setCompressor(algorithm?: CompressionAlgorithm, level?: number, threshold?: number): void
    // Return the current server advertisement.
    getAdvertisement(): NethernetServerAdvertisement
    // Start listening for connections.
    listen(): Promise<{ host: string, port: number }>
    // Close the server and disconnect all players.
    close(disconnectReason?: string): Promise<void>
    onOpenConnection: (conn: NethernetConnection) => void
    onCloseConnection: (conn: NethernetConnection, reason?: string) => void
    onEncapsulated: (buffer: Buffer, address: string) => void
    // Send a packet to a player by address.
    write<K extends PacketName>(address: string, name: K, params: PacketOf<K>, targetId?: number, senderId?: number): void

    on<E extends keyof ServerEvents>(event: E, listener: (...args: ServerEvents[E]) => void): this
    once<E extends keyof ServerEvents>(event: E, listener: (...args: ServerEvents[E]) => void): this
    off<E extends keyof ServerEvents>(event: E, listener: (...args: ServerEvents[E]) => void): this
    emit<E extends keyof ServerEvents>(event: E, ...args: ServerEvents[E]): boolean
}

export const Server: {
    new (options?: ServerOptions): Server
}

/** Events emitted by a RelayPlayer. */
export type RelayPlayerEvents = PlayerEvents & RelayPlayerPacketEvents

/** A player connected to a Relay. */
export interface RelayPlayer extends Player {
    // Upstream client connected to the destination server.
    upstream?: Client | null
    // Player profile information.
    profile?: PlayerProfile
    // Enable chunk caching for this player.
    enableChunkCaching?: boolean
    // True once the player has joined and relaying has started.
    startRelaying: boolean
    // True while the player is being transferred to another server.
    transferring?: boolean
    // Entity ID from StartGame.
    PlayerUniqueId: number
    // True once StartGame has been received.
    sentStartGame: boolean
    // Chunks waiting for StartGame.
    chunkSendCache: Buffer[]
    // Packets waiting for the upstream connection.
    pendingUpstreamPackets: Array<{ data: AnyPacket, packet: Buffer, modified?: boolean }>
    forwardToUpstream(data: AnyPacket, packet?: Buffer, modified?: boolean): void
    flushChunks(): void
    readUpstream(packet: Buffer): void
    readPacket(packet: Buffer): void
    close(reason?: string): void

    on<E extends keyof RelayPlayerEvents>(event: E, listener: (...args: RelayPlayerEvents[E]) => void): this
    once<E extends keyof RelayPlayerEvents>(event: E, listener: (...args: RelayPlayerEvents[E]) => void): this
    off<E extends keyof RelayPlayerEvents>(event: E, listener: (...args: RelayPlayerEvents[E]) => void): this
    emit<E extends keyof RelayPlayerEvents>(event: E, ...args: RelayPlayerEvents[E]): boolean
}

export interface RelayPlayerConstructor {
    new (server: Relay, conn: NethernetConnection): RelayPlayer
}

/** Extra data returned by RelayDestination.prepare. */
export interface RelayDestinationExtra {
    version?: Version
    protocolVersion?: number
    nonce?: string
    [key: string]: unknown
}

/** Destination server used by a Relay. */
export interface RelayDestination {
    // Transport used to reach the destination, or a list of transports tried in order.
    transport?: Transport
    transports?: Transport[]
    // Destination host and port.
    host: string
    port: number
    // Scheme used by the NETHERNET_BDS transport.
    scheme?: 'http' | 'https'
    // Network id used by the destination transport.
    networkId?: string | bigint
    // Remote ids used by the NETHERNET_JSONRPC transport.
    remoteIds?: Array<string | bigint> | null
    // Called before the upstream connection is created.
    prepare?: (player: RelayPlayer) => RelayDestinationExtra | undefined | void | Promise<RelayDestinationExtra | undefined | void>
    // Called when the relay closes.
    release?: () => void | Promise<void>
}

/** Options passed when creating a Relay. */
export interface RelayOptions extends ServerOptions {
    // Destination server to relay players to.
    destination: RelayDestination
    // Custom player class used for relayed connections.
    relayPlayer?: RelayPlayerConstructor
    // Force all players through a single relay connection.
    forceSingle?: boolean
    // Enable chunk caching for relayed players.
    enableChunkCaching?: boolean
    // Follow Transfer packets sent by the destination server, default is true.
    followTransfers?: boolean
    // Authentication options used for upstream connections.
    username?: string
    authflow?: Authflow
    authTitle?: string
    flow?: string
    deviceType?: string
    profilesFolder?: string
    // Called when Microsoft authorization is needed for an upstream connection.
    onMsaCode?: (code: ServerDeviceCodeResponse, player: RelayPlayer) => void
    // Skin data merged into each upstream Login packet.
    skinData?: SkinData
    // Verify the identity of NETHERNET_BDS destinations, default is true.
    verifyServerIdentity?: boolean
}

/** Events emitted by a Relay. */
export interface RelayEvents {
    connect: [player: RelayPlayer]
    join: [player: RelayPlayer, client: Client]
    close: [reason: string]
    error: [error: Error]
}

export interface Relay extends Omit<RelayType, 'on' | 'once' | 'off' | 'emit' | 'listen' | 'options'> {
    // Options passed when the relay was created.
    options: RelayOptions
    // Player class used for relayed connections.
    RelayPlayer: RelayPlayerConstructor
    // True if single connection mode is enabled.
    forceSingle?: boolean
    // Chunk caching setting.
    enableChunkCaching: boolean
    // Upstream clients keyed by downstream transport address.
    upstreams: Map<string, Client>
    // Pending transfers keyed by player id.
    transfers: Map<string, { host: string, port: number, expires: number }>
    // Advertisement sent in server discovery responses.
    advertisement: NethernetServerAdvertisement
    // Transport constructor used by this relay.
    transportServer: new (options: NethernetServerOptions, server: Server) => NethernetServerTransport
    // Transport instance created by listen().
    transport?: NethernetServerTransport
    batchHeader: number | null
    disableEncryption: boolean
    serializer: Record<string, any>
    deserializer: Record<string, any>
    // Connected players keyed by transport address.
    clients: Record<string, RelayPlayer>
    // Number of connected players.
    clientCount: number
    compressionAlgorithm?: CompressionAlgorithm
    compressionLevel?: number
    compressionThreshold?: number
    compressionHeader?: number
    // Interval that updates the advertisement.
    serverTimer?: ReturnType<typeof setInterval>
    // Return the relay address for a player.
    ownAddress(player: RelayPlayer): { host: string, port: number } | null
    // Follow a Transfer packet from the destination server.
    followTransfer(player: RelayPlayer, params: Record<string, any>): boolean
    // Connect a player to the destination server.
    openUpstreamConnection(player: RelayPlayer, clientAddr: string): Promise<void>
    // Close the upstream connection for a player address.
    closeUpstreamConnection(clientAddr: string): boolean
    // Set the compression algorithm and settings.
    setCompressor(algorithm?: CompressionAlgorithm, level?: number, threshold?: number): void
    // Return the current server advertisement.
    getAdvertisement(): NethernetServerAdvertisement
    // Start listening for connections.
    listen(): Promise<{ host?: string, port?: number }>
    // Close the relay and all upstream connections.
    close(disconnectReason?: string): Promise<void>
    onOpenConnection: (conn: NethernetConnection) => void
    onCloseConnection: (conn: NethernetConnection, reason?: string) => void
    onEncapsulated: (buffer: Buffer, address: string) => void

    on<E extends keyof RelayEvents>(event: E, listener: (...args: RelayEvents[E]) => void): this
    once<E extends keyof RelayEvents>(event: E, listener: (...args: RelayEvents[E]) => void): this
    off<E extends keyof RelayEvents>(event: E, listener: (...args: RelayEvents[E]) => void): this
    emit<E extends keyof RelayEvents>(event: E, ...args: RelayEvents[E]): boolean
}

export const Relay: {
    new (options?: RelayOptions): Relay
}

export function createClient(options: ClientOptions): Client