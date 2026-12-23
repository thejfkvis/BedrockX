import type { ServerBoundPacketName } from "./packet_names";
import type { AnyPacket, PacketOf } from "./packets";

type Listener<T> = (data: T, info?: PacketEventInfo) => void;
type EventEmitter<E> = {
  on<K extends keyof E>(event: K, listener: (data: E[K]) => void): void;
  emit<K extends keyof E>(event: K, data: E[K]): void;
};

type PacketEventInfo = {
  data: AnyPacket;
  canceled?: boolean;
  modified?: boolean;
};

export type PlayerEvents = {
  clientbound: AnyPacket;
  serverbound: AnyPacket;
};

type WritePacket = {
  write<N extends ServerBoundPacketName>(name: N | `serverbound_${N}`, params: PacketOf<N>): void;
};

export type RelayPlayer = EventEmitter<PlayerEvents> & WritePacket & {
  upstream: WritePacket;
};

export type RelayEvents = {
  connect: RelayPlayer;
  error: unknown;
  close: undefined;
};

export type Relay = EventEmitter<RelayEvents> & {
  listen(): Promise<{ host: string; port: number }>;
  close(): void;
  options: { port: number; [key: string]: unknown };
};