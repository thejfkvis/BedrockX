import type { ServerBoundPacketName } from "./packet_names";
import type { PacketOf } from "./packets";

type PlayerEvents = { [K in ServerBoundPacketName]: PacketOf<K> } & {
  kick: { message: string }
  error: unknown
  close: undefined
}

export type RelayPlayer = {
  on<E extends keyof PlayerEvents>(event: E, listener: (data: PlayerEvents[E]) => void): void
  emit<E extends keyof PlayerEvents>(event: E, data: PlayerEvents[E]): void
  write<N extends ServerBoundPacketName>(name: N, params: PacketOf<N>): void
  write<N extends ServerBoundPacketName>(name: `serverbound_${N}`, params: PacketOf<N>): void
  upstream: {
    write<N extends ServerBoundPacketName>(name: N, params: PacketOf<N>): void,
    write<N extends ServerBoundPacketName>(name: `serverbound_${N}`, params: PacketOf<N>): void
  }
}

type RelayEvents = {
  connect: RelayPlayer
  error: unknown
  close: undefined
}
export type Relay = {
  on<E extends keyof RelayEvents>(event: E, listener: (data: RelayEvents[E]) =>  void): void
  emit<E extends keyof RelayEvents>(event: E, data: RelayEvents[E]): void;
  listen(): void;
  close(): void;
  options: {
    port: number;
    [key: string]: unknown
  }
}


export type { PlayerEvents, RelayEvents }