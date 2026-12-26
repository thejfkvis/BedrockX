import type { PacketName } from "./packet_names";
import type { PacketOf } from "./packets";

type PacketEvents = { [K in PacketName]: PacketOf<K> };

type ClientEvents = {
  kick: { message: string };
  error: unknown;
  close: undefined;
};

type Events = PacketEvents & ClientEvents;

export type Client = {
  on<E extends PacketName>(event: E, listener: (data: { TargetId: number; Params: PacketOf<E> }) => void): void;
  on<E extends keyof ClientEvents>(event: E, listener: (data: ClientEvents[E]) => void): void;
  emit<E extends PacketName>(event: E, data: { TargetId: number; Params: PacketOf<E> }): void;
  emit<E extends keyof ClientEvents>(event: E, data: ClientEvents[E]): void;
  write<N extends PacketName>(name: N, params: PacketOf<N>, targetId?: number, senderId?: number): void;
  disconnect(): void;
};

export type { Events };