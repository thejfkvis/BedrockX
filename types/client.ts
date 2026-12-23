import type { ServerBoundPacketName } from "./packet_names";
import type { PacketOf } from "./packets";

type Events = { [K in ServerBoundPacketName]: PacketOf<K> }& {
  kick: {message: string }
  error: unknown;
  close: undefined;
}
export type Client = {
  on<E extends keyof Events>(event: E, listener: (data: Events[E])=> void): void
  emit<E extends keyof Events>(event: E, data: Events[E]): void;
  write<N extends ServerBoundPacketName>(name: N, params: PacketOf<N>): void;
  write<N extends ServerBoundPacketName>(name: `serverbound_${N}`, params: PacketOf<N>): void;
  disconnect(): void;
}

export type { Events }