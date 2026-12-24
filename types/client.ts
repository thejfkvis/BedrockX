import type { PacketName } from "./packet_names";
import type { PacketOf } from "./packets";

type Events = { [K in PacketName]: PacketOf<K> }& {
  kick: {message: string }
  error: unknown;
  close: undefined;
}

export type Client = {
  on<E extends keyof Events>(event: E, listener: (data: { TargetId: Number, Params: Events[E] })=> void): void
  emit<E extends keyof Events>(event: E, data: Events[E]): void;
  write<N extends PacketName>(name: N, params: PacketOf<N>, targetId: Number, senderId: Number): void;
  write<N extends PacketName>(name: N, params: PacketOf<N>, targetId: Number, senderId: Number): void;
  disconnect(): void;
}

export type { Events }