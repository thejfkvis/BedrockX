import type { PacketName } from "./packet_names";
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

type PacketEvent<N extends PacketName, Extra> = {
  [K in N]: { Name: K; Params: PacketOf<K> } & Extra
}[N];

export type ClientboundPacket<K extends PacketName = PacketName> = PacketEvent<K, { TargetId: number }>;
export type ServerboundPacket<K extends PacketName = PacketName> = PacketEvent<K, { SenderId: number }>;

export type PlayerEvents = {
  clientbound: ClientboundPacket;
  serverbound: ServerboundPacket;
};

type WritePacket = {
  write<N extends PacketName>(name: N, params: PacketOf<N>, targetId?: number, senderId?: number): void;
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