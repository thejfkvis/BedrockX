/* 
This was Auto generated from protocol.json and the Generator isnt perfect!
If you find a Bug Please create an issue or a Pr to fix it
*/
export type UUID = string
export interface NBT { [k: string]: unknown }
export interface MapInfo { [k: string]: unknown }

export type ProtocolString = string;
export type ByteArray = Uint8Array;
export type SignedByteArray = Uint8Array;
export type LittleString = string;
export type LatinString = string;
export type ShortArray = Uint8Array;
export type ShortString = string;
export type TexturePackInfos = {
  uuid: string;
  version: ProtocolString;
  size: bigint;
  content_key: ProtocolString;
  sub_pack_name: ProtocolString;
  content_identity: ProtocolString;
  has_scripts: boolean;
  addon_pack: boolean;
  rtx_enabled: boolean;
  cdn_url: ProtocolString;
}[];
export type ResourcePackIdVersions = {
  uuid: ProtocolString;
  version: ProtocolString;
  name: ProtocolString;
}[];
export type ResourcePackIds = ProtocolString[];
export type Experiment = {
  name: ProtocolString;
  enabled: boolean;
};
export type Experiments = Experiment[];
export type GameMode = "survival" | "creative" | "adventure" | "survival_spectator" | "creative_spectator" | "fallback" | "spectator";
export type GameRuleI32 = {
  name: ProtocolString;
  editable: boolean;
  type: "bool" | "int" | "float";
  value: boolean | number;
};
export type GameRuleVarint = {
  name: ProtocolString;
  editable: boolean;
  type: "bool" | "int" | "float";
  value: boolean | number;
};
export type Blob = {
  hash: bigint;
  payload: ByteArray;
};
export type BlockProperties = {
  name: ProtocolString;
  state: NBT;
}[];
export type Itemstates = ({
  name: ProtocolString;
  runtime_id: number;
  component_based: boolean;
  version: "legacy" | "data_driven" | "none";
  nbt: NBT;
})[];
export type ItemExtraDataWithBlockingTick = {
  has_nbt: "false" | "true";
  nbt: {
  version: number;
  nbt: NBT;
};
  can_place_on: ShortString[];
  can_destroy: ShortString[];
  blocking_tick: bigint;
};
export type ItemExtraDataWithoutBlockingTick = {
  has_nbt: "false" | "true";
  nbt: {
  version: number;
  nbt: NBT;
};
  can_place_on: ShortString[];
  can_destroy: ShortString[];
};
export type ItemLegacy = {
  network_id: number;
  count: number;
  metadata: number;
  block_runtime_id: number;
  extra: ItemExtraDataWithBlockingTick | ItemExtraDataWithoutBlockingTick;
};
export type ItemV4 = {
  network_id: number;
  count: number;
  metadata: number;
  has_stack_id: boolean;
  stack_id: number;
  block_runtime_id: number;
  extra: ItemExtraDataWithBlockingTick | ItemExtraDataWithoutBlockingTick;
};
export type ItemV4s = ItemV4[];
export type Vec3i = {
  x: number;
  y: number;
  z: number;
};
export type Vec3li = {
  x: number;
  y: number;
  z: number;
};
export type Vec3u = {
  x: number;
  y: number;
  z: number;
};
export type Vec3f = {
  x: number;
  y: number;
  z: number;
};
export type Vec3i8 = {
  x: number;
  y: number;
  z: number;
};
export type Vec2f = {
  x: number;
  z: number;
};
export type Vec3fopts = {
  x: number | undefined;
  y: number | undefined;
  z: number | undefined;
};
export type Vec2fopts = {
  x: number | undefined;
  y: number | undefined;
};
export type MetadataDictionary = ({
  key: "flags" | "health" | "variant" | "color" | "nametag" | "owner_eid" | "target_eid" | "air" | "potion_color" | "potion_ambient" | "jump_duration" | "hurt_time" | "hurt_direction" | "paddle_time_left" | "paddle_time_right" | "experience_value" | "minecart_display_block" | "minecart_display_offset" | "minecart_has_display" | "horse_type" | "creeper_swell" | "creeper_swell_direction" | "charge_amount" | "enderman_held_runtime_id" | "entity_age" | "player_flags" | "player_index" | "player_bed_position" | "fireball_power_x" | "fireball_power_y" | "fireball_power_z" | "aux_power" | "fish_x" | "fish_z" | "fish_angle" | "potion_aux_value" | "lead_holder_eid" | "scale" | "interactive_tag" | "npc_skin_id" | "url_tag" | "max_airdata_max_air" | "mark_variant" | "container_type" | "container_base_size" | "container_extra_slots_per_strength" | "block_target" | "wither_invulnerable_ticks" | "wither_target_1" | "wither_target_2" | "wither_target_3" | "wither_aerial_attack" | "boundingbox_width" | "boundingbox_height" | "fuse_length" | "rider_seat_position" | "rider_rotation_locked" | "rider_max_rotation" | "rider_min_rotation" | "rider_seat_rotation_offset" | "area_effect_cloud_radius" | "area_effect_cloud_waiting" | "area_effect_cloud_particle_id" | "shulker_peek_id" | "shulker_attach_face" | "shulker_attached" | "shulker_attach_pos" | "trading_player_eid" | "trading_career" | "has_command_block" | "command_block_command" | "command_block_last_output" | "command_block_track_output" | "controlling_rider_seat_number" | "strength" | "max_strength" | "evoker_spell_casting_color" | "limited_life" | "armor_stand_pose_index" | "ender_crystal_time_offset" | "always_show_nametag" | "color_2" | "name_author" | "score_tag" | "balloon_attached_entity" | "pufferfish_size" | "bubble_time" | "agent" | "sitting_amount" | "sitting_amount_previous" | "eating_counter" | "flags_extended" | "laying_amount" | "laying_amount_previous" | "area_effect_cloud_duration" | "area_effect_cloud_spawn_time" | "area_effect_cloud_change_rate" | "area_effect_cloud_change_on_pickup" | "area_effect_cloud_pickup_count" | "interact_text" | "trade_tier" | "max_trade_tier" | "trade_experience" | "skin_id" | "spawning_frames" | "command_block_tick_delay" | "command_block_execute_on_first_tick" | "ambient_sound_interval" | "ambient_sound_interval_range" | "ambient_sound_event_name" | "fall_damage_multiplier" | "name_raw_text" | "can_ride_target" | "low_tier_cured_discount" | "high_tier_cured_discount" | "nearby_cured_discount" | "nearby_cured_discount_timestamp" | "hitbox" | "is_buoyant" | "freezing_effect_strength" | "buoyancy_data" | "goat_horn_count" | "update_properties" | "movement_sound_distance_offset" | "heartbeat_interval_ticks" | "heartbeat_sound_event" | "player_last_death_position" | "player_last_death_dimension" | "player_has_died" | "collision_box" | "visible_mob_effects" | "filtered_name" | "bed_enter_position" | "seat_third_person_camera_radius" | "seat_camera_relax_distance_smoothing" | "aim_assist_priority_preset_id" | "aim_assist_priority_category_id" | "aim_assist_priority_actor_id" | "arrow_shooter_id" | "firework_direction" | "firework_shooter_id" | "reserved_139" | "nameplate_render_distance_max";
  type: "byte" | "short" | "int" | "float" | "string" | "compound" | "vec3i" | "long" | "vec3f";
  legacy_type: number;
  value: MetadataFlags1 | MetadataFlags2 | number | number | ProtocolString | NBT | Vec3i | bigint | Vec3f;
})[];
export type MetadataFlags1 = {
  onfire: boolean;
  sneaking: boolean;
  riding: boolean;
  sprinting: boolean;
  action: boolean;
  invisible: boolean;
  tempted: boolean;
  inlove: boolean;
  saddled: boolean;
  powered: boolean;
  ignited: boolean;
  baby: boolean;
  converting: boolean;
  critical: boolean;
  can_show_nametag: boolean;
  always_show_nametag: boolean;
  no_ai: boolean;
  silent: boolean;
  wallclimbing: boolean;
  can_climb: boolean;
  swimmer: boolean;
  can_fly: boolean;
  walker: boolean;
  resting: boolean;
  sitting: boolean;
  angry: boolean;
  interested: boolean;
  charged: boolean;
  tamed: boolean;
  orphaned: boolean;
  leashed: boolean;
  sheared: boolean;
  gliding: boolean;
  elder: boolean;
  moving: boolean;
  breathing: boolean;
  chested: boolean;
  stackable: boolean;
  showbase: boolean;
  rearing: boolean;
  vibrating: boolean;
  idling: boolean;
  evoker_spell: boolean;
  charge_attack: boolean;
  wasd_controlled: boolean;
  can_power_jump: boolean;
  can_dash: boolean;
  linger: boolean;
  has_collision: boolean;
  affected_by_gravity: boolean;
  fire_immune: boolean;
  dancing: boolean;
  enchanted: boolean;
  show_trident_rope: boolean;
  container_private: boolean;
  transforming: boolean;
  spin_attack: boolean;
  swimming: boolean;
  bribed: boolean;
  pregnant: boolean;
  laying_egg: boolean;
  rider_can_pick: boolean;
  transition_sitting: boolean;
  eating: boolean;
  laying_down: boolean;
};
export type MetadataFlags2 = {
  sneezing: boolean;
  trusting: boolean;
  rolling: boolean;
  scared: boolean;
  in_scaffolding: boolean;
  over_scaffolding: boolean;
  fall_through_scaffolding: boolean;
  blocking: boolean;
  transition_blocking: boolean;
  blocked_using_shield: boolean;
  blocked_using_damaged_shield: boolean;
  sleeping: boolean;
  wants_to_wake: boolean;
  trade_interest: boolean;
  door_breaker: boolean;
  breaking_obstruction: boolean;
  door_opener: boolean;
  illager_captain: boolean;
  stunned: boolean;
  roaring: boolean;
  delayed_attacking: boolean;
  avoiding_mobs: boolean;
  avoiding_block: boolean;
  facing_target_to_range_attack: boolean;
  hidden_when_invisible: boolean;
  is_in_ui: boolean;
  stalking: boolean;
  emoting: boolean;
  celebrating: boolean;
  admiring: boolean;
  celebrating_special: boolean;
  unknown95: boolean;
  ram_attack: boolean;
  playing_dead: boolean;
  in_ascendable_block: boolean;
  over_descendable_block: boolean;
  croaking: boolean;
  eat_mob: boolean;
  jump_goal_jump: boolean;
  emerging: boolean;
  sniffing: boolean;
  digging: boolean;
  sonic_boom: boolean;
  has_dash_cooldown: boolean;
  push_towards_closest_space: boolean;
  scenting: boolean;
  rising: boolean;
  feeling_happy: boolean;
  searching: boolean;
  crawling: boolean;
  timer_flag_1: boolean;
  timer_flag_2: boolean;
  timer_flag_3: boolean;
  body_rotation_blocked: boolean;
  render_when_invisible: boolean;
  body_rotation_axis_aligned: boolean;
  collidable: boolean;
  wasd_air_controlled: boolean;
  does_server_auth_only_dismount: boolean;
  body_rotation_always_follows_head: boolean;
  can_use_vertical_movement_action: boolean;
  rotation_locked_to_vehicle: boolean;
  uses_legacy_friction: boolean;
  uses_uniform_air_drag: boolean;
  nameplate_depth_tested: boolean;
  not_pickable_from_inside: boolean;
};
export type Link = {
  ridden_entity_id: bigint;
  rider_entity_id: bigint;
  type: number;
  immediate: boolean;
  rider_initiated: boolean;
  angular_velocity: number;
};
export type Links = Link[];
export type PassengerOfBlockData = {
  block_position: BlockCoordinates;
  offset: Vec3f;
  rotation: number;
  rotation_limit: number;
  emote_type: "standing" | "riding" | "laying";
  block_type: bigint;
  pack_id: string;
};
export type EntityAttributes = {
  name: ProtocolString;
  min: number;
  value: number;
  max: number;
}[];
export type EntityProperties = {
  ints: {
  index: number;
  value: number;
}[];
  floats: {
  index: number;
  value: number;
}[];
};
export type Rotation = {
  yaw: number;
  pitch: number;
  head_yaw: number;
};
export type BlockCoordinates = {
  x: number;
  y: number;
  z: number;
};
export type PlayerAttributes = {
  min: number;
  max: number;
  current: number;
  default_min: number;
  default_max: number;
  default: number;
  name: ProtocolString;
  modifiers: {
  id: ProtocolString;
  name: ProtocolString;
  amount: number;
  operation: number;
  operand: number;
  serializable: boolean;
}[];
}[];
export type TransactionUseItem = {
  action_type: "click_block" | "click_air" | "break_block" | "attack";
  trigger_type: "unknown" | "player_input" | "simulation_tick";
  block_position: BlockCoordinates;
  face: number;
  hotbar_slot: number;
  hand: "main_hand" | "off_hand";
  held_item: ItemV4;
  player_pos: Vec3f;
  click_pos: Vec3f;
  block_runtime_id: number;
  client_prediction: "failure" | "success";
  client_cooldown_state: "off" | "on";
};
export type TransactionActions = ({
  source_type: "container" | "global" | "world_interaction" | "creative" | "craft_slot" | "craft";
  window_id: number | undefined;
  flags: number | undefined;
  slot: number;
  old_item: ItemV4;
  new_item: ItemV4;
})[];
export type TransactionLegacy = {
  legacy_request_id: number;
  legacy_transactions: {
  container_id: number;
  changed_slots: {
  slot_id: number;
}[];
}[] | undefined;
};
export type Transaction = {
  legacy: TransactionLegacy;
  transaction_type: "normal" | "inventory_mismatch" | "item_use" | "item_use_on_entity" | "item_release";
  actions: TransactionActions;
  transaction_data: undefined | TransactionUseItem | {
  entity_runtime_id: bigint;
  action_type: "interact" | "attack";
  hotbar_slot: number;
  hand: "main_hand" | "off_hand";
  held_item: ItemV4;
  player_pos: Vec3f;
  click_pos: Vec3f;
} | {
  action_type: "release" | "consume";
  hotbar_slot: number;
  held_item: ItemV4;
  head_pos: Vec3f;
  hand: "main_hand" | "off_hand";
};
};
export type ItemStacks = ItemV4[];
export type RecipeIngredient = {
  type: "invalid";
  metadata: number;
  count: number;
} | {
  type: "valid";
  descriptor_type: ProtocolString;
  metadata: number;
  count: number;
} | {
  type: "valid";
  descriptor_type: ProtocolString;
  name: ProtocolString;
  metadata: number;
  count: number;
} | {
  type: "valid";
  descriptor_type: ProtocolString;
  expression: ProtocolString;
  version: number;
  count: number;
} | {
  type: "valid";
  descriptor_type: ProtocolString;
  tag: ProtocolString;
  metadata: number;
  count: number;
};
export type PotionTypeRecipes = {
  input_item_id: number;
  input_item_meta: number;
  ingredient_id: number;
  ingredient_meta: number;
  output_item_id: number;
  output_item_meta: number;
}[];
export type PotionContainerChangeRecipes = {
  input_item_id: number;
  ingredient_id: number;
  output_item_id: number;
}[];
export type ShapedRecipe = {
  recipe_id: LatinString;
  width: number;
  height: number;
  input: RecipeIngredient[];
  output: ItemLegacy[];
  uuid: string;
  block: ProtocolString;
  priority: number;
  assume_symmetry: boolean;
  unlocking_requirement: RecipeUnlockingRequirement | undefined;
  network_id: number;
};
export type ShapelessRecipe = {
  recipe_id: LatinString;
  input: RecipeIngredient[];
  output: ItemLegacy[];
  uuid: string;
  block: ProtocolString;
  priority: number;
  unlocking_requirement: RecipeUnlockingRequirement | undefined;
  network_id: number;
};
export type MultiRecipe = {
  uuid: string;
  network_id: number;
};
export type SmithingTransformRecipe = {
  recipe_id: LatinString;
  template: RecipeIngredient;
  base: RecipeIngredient;
  addition: RecipeIngredient;
  result: ItemLegacy;
  tag: ProtocolString;
  network_id: number;
};
export type SmithingTrimRecipe = {
  recipe_id: LatinString;
  template: RecipeIngredient;
  input: RecipeIngredient;
  addition: RecipeIngredient;
  block: ProtocolString;
  network_id: number;
};
export type RecipeUnlockingRequirement = {
  context: "none" | "always_unlocked" | "player_in_water" | "player_has_many_items";
  ingredients: RecipeIngredient[] | undefined;
};
export type SkinImage = {
  width: number;
  height: number;
  data: ByteArray;
};
export type PersonaPieceType = "unknown" | "skeleton" | "body" | "skin" | "bottom" | "feet" | "dress" | "top" | "high_pants" | "hands" | "outerwear" | "facial_hair" | "mouth" | "eyes" | "hair" | "hood" | "back" | "face_accessory" | "head" | "legs" | "left_leg" | "right_leg" | "arms" | "left_arm" | "right_arm" | "capes" | "classic_skin" | "emote" | "coco" | "unsupported";
export type Skin = {
  skin_id: ProtocolString;
  skin_resource_pack: ProtocolString;
  skin_data: SkinImage;
  animations: {
  skin_image: SkinImage;
  animation_type: number;
  animation_frames: number;
  expression_type: number;
}[];
  cape_data: SkinImage;
  geometry_data: ProtocolString;
  geometry_data_version: ProtocolString;
  animation_data: ProtocolString;
  cape_id: ProtocolString;
  full_skin_id: ProtocolString;
  arm_size: "slim" | "wide";
  skin_color: number;
  personal_pieces: {
  piece_id: ProtocolString;
  piece_type: PersonaPieceType;
  pack_id: string;
  is_default_piece: boolean;
  product_id: ProtocolString;
}[];
  piece_tint_colors: {
  piece_type: ProtocolString;
  colors: number[];
}[];
  premium: boolean;
  persona: boolean;
  cape_on_classic: boolean;
  primary_user: boolean;
  overriding_player_appearance: boolean;
  trusted: ProtocolString;
  profile_hash: ProtocolString;
};
export type PlayerRecord = {
  type: "add";
  legacy_type: number;
  uuid: string;
  entity_unique_id: bigint;
  username: ProtocolString;
  xbox_user_id: ProtocolString;
  play_fab_id: ProtocolString;
  platform_chat_id: ProtocolString;
  build_platform: number;
  skin_data: Skin;
  is_teacher: boolean;
  is_host: boolean;
  is_subclient: boolean;
  player_color: number;
} | {
  type: "remove";
  legacy_type: number;
  uuid: string;
};
export type PlayerRecords = PlayerRecord[];
export type Enchant = {
  id: number;
  level: number;
};
export type EnchantOption = {
  cost: number;
  slot_flags: number;
  equip_enchants: Enchant[];
  held_enchants: Enchant[];
  self_enchants: Enchant[];
  name: ProtocolString;
  option_id: number;
};
export type Action = "start_break" | "abort_break" | "stop_break" | "get_updated_block" | "drop_item" | "start_sleeping" | "stop_sleeping" | "respawn" | "jump" | "start_sprint" | "stop_sprint" | "start_sneak" | "stop_sneak" | "creative_player_destroy_block" | "dimension_change_ack" | "start_glide" | "stop_glide" | "build_denied" | "crack_break" | "change_skin" | "set_enchatnment_seed" | "swimming" | "stop_swimming" | "start_spin_attack" | "stop_spin_attack" | "interact_block" | "predict_break" | "continue_break" | "start_item_use_on" | "stop_item_use_on" | "handled_teleport" | "missed_swing" | "start_crawling" | "stop_crawling" | "start_flying" | "stop_flying" | "received_server_data" | "start_using_item" | "swap_offhand";
export type StackRequestSlotInfo = {
  slot_type: FullContainerName;
  slot: number;
  stack_id: number;
};
export type RecipeIngredient2 = {
  type: "invalid";
  legacy_type: number;
  count: number;
} | {
  type: "name";
  legacy_type: number;
  name: ProtocolString;
  metadata: number;
  count: number;
} | {
  type: "molang";
  legacy_type: number;
  expression: ProtocolString;
  version: number;
  count: number;
} | {
  type: "item_tag";
  legacy_type: number;
  tag: ProtocolString;
  count: number;
};
export type ItemStackRequestInstanceDescriptor = {
  type: "invalid";
  legacy_type: number;
  count: number;
  block_runtime_id: number;
  extra: ItemExtraDataWithoutBlockingTick;
} | {
  type: "invalid" | "name";
  legacy_type: number;
  name: ProtocolString;
  metadata: number;
  count: number;
  block_runtime_id: number;
  extra: ItemExtraDataWithoutBlockingTick;
};
export type ItemStackRequest = {
  request_id: number;
  actions: ({
  type_id: "take";
  legacy_type_id: number;
  count: number;
  source: StackRequestSlotInfo;
  destination: StackRequestSlotInfo;
} | {
  type_id: "place";
  legacy_type_id: number;
  count: number;
  source: StackRequestSlotInfo;
  destination: StackRequestSlotInfo;
} | {
  type_id: "swap";
  legacy_type_id: number;
  source: StackRequestSlotInfo;
  destination: StackRequestSlotInfo;
} | {
  type_id: "drop";
  legacy_type_id: number;
  count: number;
  source: StackRequestSlotInfo;
  randomly: boolean;
} | {
  type_id: "destroy";
  legacy_type_id: number;
  count: number;
  source: StackRequestSlotInfo;
} | {
  type_id: "consume";
  legacy_type_id: number;
  count: number;
  source: StackRequestSlotInfo;
} | {
  type_id: "create";
  legacy_type_id: number;
  result_slot_id: number;
} | {
  type_id: "beacon_payment";
  legacy_type_id: number;
  primary_effect: number;
  secondary_effect: number;
} | {
  type_id: "mine_block";
  legacy_type_id: number;
  hotbar_slot: number;
  predicted_durability: number;
  network_id: number;
} | {
  type_id: "craft_recipe";
  legacy_type_id: number;
  recipe_network_id: number;
  times_crafted: number;
} | {
  type_id: "craft_recipe_auto";
  legacy_type_id: number;
  recipe_network_id: number;
  times_crafted: number;
  ingredients: RecipeIngredient2[];
} | {
  type_id: "craft_creative";
  legacy_type_id: number;
  item_id: number;
  times_crafted: number;
} | {
  type_id: "optional";
  legacy_type_id: number;
  recipe_network_id: number;
  filtered_string_index: number;
} | {
  type_id: "craft_grindstone_request";
  legacy_type_id: number;
  recipe_network_id: number;
  times_crafted: number;
  cost: number;
} | {
  type_id: "craft_loom_request";
  legacy_type_id: number;
  pattern: ProtocolString;
  times_crafted: number;
} | {
  type_id: "craft_disc_press";
  legacy_type_id: number;
  track_sound_event_id: ProtocolString;
  times_crafted: number;
} | {
  type_id: "non_implemented";
  legacy_type_id: number;
} | {
  type_id: "results_deprecated";
  legacy_type_id: number;
  result_items: ItemStackRequestInstanceDescriptor[];
  times_crafted: number;
})[];
  custom_names: ProtocolString[];
  cause: "chat_public" | "chat_whisper" | "sign_text" | "anvil_text" | "book_and_quill_text" | "command_block_text" | "block_actor_data_text" | "join_event_text" | "leave_event_text" | "slash_command_chat" | "cartography_text" | "kick_command" | "title_command" | "summon_command";
};
export type ItemStackResponses = ({
  status: "ok" | "error";
  request_id: number;
  containers: (({
  slot_type: FullContainerName;
  slots: ({
  slot: number;
  hotbar_slot: number;
  count: number;
  item_stack_id: number | undefined;
  custom_name: ProtocolString;
  filtered_custom_name: ProtocolString;
  durability_correction: number;
})[];
})[]) | undefined;
})[];
export type CommandOrigin = {
  type: ProtocolString;
  uuid: string;
  request_id: ProtocolString;
  player_entity_id: bigint;
};
export type TrackedObject = {
  type: "entity" | "block";
  entity_unique_id: bigint | undefined;
  block_position: BlockCoordinates | undefined;
};
export type MapDecoration = {
  type: "marker_white" | "marker_green" | "marker_red" | "marker_blue" | "cross_white" | "triangle_red" | "square_white" | "marker_sign" | "marker_pink" | "marker_orange" | "marker_yellow" | "marker_teal" | "triangle_green" | "small_square_white" | "mansion" | "monument" | "no_draw" | "village_desert" | "village_plains" | "village_savanna" | "village_snowy" | "village_taiga" | "jungle_temple" | "witch_hut =>" | "witch_hut";
  rotation: number;
  x: number;
  y: number;
  label: ProtocolString;
  color_abgr: number;
};
export type StructureBlockSettings = {
  palette_name: ProtocolString;
  ignore_entities: boolean;
  ignore_blocks: boolean;
  non_ticking_players_and_ticking_areas: boolean;
  size: BlockCoordinates;
  structure_offset: BlockCoordinates;
  last_editing_player_unique_id: bigint;
  rotation: "none" | "90_deg" | "180_deg" | "270_deg";
  mirror: "none" | "x_axis" | "z_axis" | "both_axes";
  animation_mode: "none" | "layers" | "blocks";
  animation_duration: number;
  integrity: number;
  seed: number;
  pivot: Vec3f;
};
export type EducationSharedResourceURI = {
  button_name: ProtocolString;
  link_uri: ProtocolString;
};
export type EducationExternalLinkSettings = {
  url: ProtocolString;
  display_name: ProtocolString;
};
export type BlockUpdate = {
  position: BlockCoordinates;
  runtime_id: number;
  flags: number;
  entity_unique_id: bigint;
  transition_type: "entity" | "create" | "destroy";
};
export type MaterialReducer = {
  mix: number;
  items: {
  network_id: number;
  count: number;
};
};
export type PermissionLevel = "visitor" | "member" | "operator" | "custom";
export type CommandPermissionLevel = "normal" | "operator" | "automation" | "host" | "owner" | "internal";
export type CommandPermissionLevelVarint = "normal" | "operator" | "automation" | "host" | "owner" | "internal";
export type WindowID = "inventory" | "first" | "last" | "offhand" | "armor" | "creative" | "hotbar" | "fixed_inventory" | "ui" | "drop_contents" | "beacon" | "trading_output" | "trading_use_inputs" | "trading_input_2" | "trading_input_1" | "enchant_output" | "enchant_material" | "enchant_input" | "anvil_output" | "anvil_result" | "anvil_material" | "container_input" | "crafting_use_ingredient" | "crafting_result" | "crafting_remove_ingredient" | "crafting_add_ingredient" | "none";
export type WindowIDVarint = "inventory" | "first" | "last" | "offhand" | "armor" | "creative" | "hotbar" | "fixed_inventory" | "ui" | "drop_contents" | "beacon" | "trading_output" | "trading_use_inputs" | "trading_input_2" | "trading_input_1" | "enchant_output" | "enchant_material" | "enchant_input" | "anvil_output" | "anvil_result" | "anvil_material" | "container_input" | "crafting_use_ingredient" | "crafting_result" | "crafting_remove_ingredient" | "crafting_add_ingredient" | "none";
export type WindowIDZigzag32 = "inventory" | "first" | "last" | "offhand" | "armor" | "creative" | "hotbar" | "fixed_inventory" | "ui" | "drop_contents" | "beacon" | "trading_output" | "trading_use_inputs" | "trading_input_2" | "trading_input_1" | "enchant_output" | "enchant_material" | "enchant_input" | "anvil_output" | "anvil_result" | "anvil_material" | "container_input" | "crafting_use_ingredient" | "crafting_result" | "crafting_remove_ingredient" | "crafting_add_ingredient" | "none";
export type WindowType = "container" | "workbench" | "furnace" | "enchantment" | "brewing_stand" | "anvil" | "dispenser" | "dropper" | "hopper" | "cauldron" | "minecart_chest" | "minecart_hopper" | "horse" | "beacon" | "structure_editor" | "trading" | "command_block" | "jukebox" | "armor" | "hand" | "compound_creator" | "element_constructor" | "material_reducer" | "lab_table" | "loom" | "lectern" | "grindstone" | "blast_furnace" | "smoker" | "stonecutter" | "cartography" | "hud" | "jigsaw_editor" | "smithing_table" | "chest_boat" | "decorated_pot" | "crafter" | "disc_press" | "virtual_container" | "none" | "inventory";
export type ContainerSlotType = "anvil_input" | "anvil_material" | "anvil_result" | "smithing_table_input" | "smithing_table_material" | "smithing_table_result" | "armor" | "container" | "beacon_payment" | "brewing_input" | "brewing_result" | "brewing_fuel" | "hotbar_and_inventory" | "crafting_input" | "crafting_output" | "recipe_construction" | "recipe_nature" | "recipe_items" | "recipe_search" | "recipe_search_bar" | "recipe_equipment" | "recipe_book" | "enchanting_input" | "enchanting_lapis" | "furnace_fuel" | "furnace_ingredient" | "furnace_output" | "horse_equip" | "hotbar" | "inventory" | "shulker" | "trade_ingredient1" | "trade_ingredient2" | "trade_result" | "offhand" | "compcreate_input" | "compcreate_output" | "elemconstruct_output" | "matreduce_input" | "matreduce_output" | "labtable_input" | "loom_input" | "loom_dye" | "loom_material" | "loom_result" | "blast_furnace_ingredient" | "smoker_ingredient" | "trade2_ingredient1" | "trade2_ingredient2" | "trade2_result" | "grindstone_input" | "grindstone_additional" | "grindstone_result" | "stonecutter_input" | "stonecutter_result" | "cartography_input" | "cartography_additional" | "cartography_result" | "barrel" | "cursor" | "creative_output" | "smithing_table_template" | "crafter" | "dynamic" | "registry" | "recipe_food" | "recipe_blocks" | "disc_press_block" | "disc_press_dye" | "disc_press_disc" | "disc_press_result_preview" | "virtual_container";
export type SoundType = "ItemUseOn" | "Hit" | "Step" | "Fly" | "Jump" | "Break" | "Place" | "HeavyStep" | "Gallop" | "Fall" | "Ambient" | "AmbientBaby" | "AmbientInWater" | "Breathe" | "Death" | "DeathInWater" | "DeathToZombie" | "Hurt" | "HurtInWater" | "Mad" | "Boost" | "Bow" | "SquishBig" | "SquishSmall" | "FallBig" | "FallSmall" | "Splash" | "Fizz" | "Flap" | "Swim" | "Drink" | "Eat" | "Takeoff" | "Shake" | "Plop" | "Land" | "Saddle" | "Armor" | "ArmorStandPlace" | "AddChest" | "Throw" | "Attack" | "AttackNoDamage" | "AttackStrong" | "Warn" | "Shear" | "Milk" | "Thunder" | "Explode" | "Fire" | "Ignite" | "Fuse" | "Stare" | "Spawn" | "Shoot" | "BreakBlock" | "Launch" | "Blast" | "LargeBlast" | "Twinkle" | "Remedy" | "Unfect" | "LevelUp" | "BowHit" | "BulletHit" | "ExtinguishFire" | "ItemFizz" | "ChestOpen" | "ChestClosed" | "ShulkerBoxOpen" | "ShulkerBoxClosed" | "EnderChestOpen" | "EnderChestClosed" | "PowerOn" | "PowerOff" | "Attach" | "Detach" | "Deny" | "Tripod" | "Pop" | "DropSlot" | "Note" | "Thorns" | "PistonIn" | "PistonOut" | "Portal" | "Water" | "LavaPop" | "Lava" | "Burp" | "BucketFillWater" | "BucketFillLava" | "BucketEmptyWater" | "BucketEmptyLava" | "ArmorEquipChain" | "ArmorEquipDiamond" | "ArmorEquipGeneric" | "ArmorEquipGold" | "ArmorEquipIron" | "ArmorEquipLeather" | "ArmorEquipElytra" | "Record13" | "RecordCat" | "RecordBlocks" | "RecordChirp" | "RecordFar" | "RecordMall" | "RecordMellohi" | "RecordStal" | "RecordStrad" | "RecordWard" | "Record11" | "RecordWait" | "StopRecord" | "Flop" | "GuardianCurse" | "MobWarning" | "MobWarningBaby" | "Teleport" | "ShulkerOpen" | "ShulkerClose" | "Haggle" | "HaggleYes" | "HaggleNo" | "HaggleIdle" | "ChorusGrow" | "ChorusDeath" | "Glass" | "PotionBrewed" | "CastSpell" | "PrepareAttackSpell" | "PrepareSummon" | "PrepareWololo" | "Fang" | "Charge" | "CameraTakePicture" | "LeashKnotPlace" | "LeashKnotBreak" | "AmbientGrowl" | "AmbientWhine" | "AmbientPant" | "AmbientPurr" | "AmbientPurreow" | "DeathMinVolume" | "DeathMidVolume" | "ImitateBlaze" | "ImitateCaveSpider" | "ImitateCreeper" | "ImitateElderGuardian" | "ImitateEnderDragon" | "ImitateEnderman" | "ImitateEndermite" | "ImitateEvocationIllager" | "ImitateGhast" | "ImitateHusk" | "ImitateIllusionIllager" | "ImitateMagmaCube" | "ImitatePolarBear" | "ImitateShulker" | "ImitateSilverfish" | "ImitateSkeleton" | "ImitateSlime" | "ImitateSpider" | "ImitateStray" | "ImitateVex" | "ImitateVindicationIllager" | "ImitateWitch" | "ImitateWither" | "ImitateWitherSkeleton" | "ImitateWolf" | "ImitateZombie" | "ImitateZombiePigman" | "ImitateZombieVillager" | "EnderEyePlaced" | "EndPortalCreated" | "AnvilUse" | "BottleDragonBreath" | "PortalTravel" | "TridentHit" | "TridentReturn" | "TridentRiptide1" | "TridentRiptide2" | "TridentRiptide3" | "TridentThrow" | "TridentThunder" | "TridentHitGround" | "Default" | "FletchingTableUse" | "ElemConstructOpen" | "IceBombHit" | "BalloonPop" | "LtReactionIceBomb" | "LtReactionBleach" | "LtReactionElephantToothpaste" | "LtReactionElephantToothpaste2" | "LtReactionGlowStick" | "LtReactionGlowStick2" | "LtReactionLuminol" | "LtReactionSalt" | "LtReactionFertilizer" | "LtReactionFireball" | "LtReactionMagnesiumSalt" | "LtReactionMiscFire" | "LtReactionFire" | "LtReactionMiscExplosion" | "LtReactionMiscMystical" | "LtReactionMiscMystical2" | "LtReactionProduct" | "SparklerUse" | "GlowStickUse" | "SparklerActive" | "ConvertToDrowned" | "BucketFillFish" | "BucketEmptyFish" | "BubbleColumnUpwards" | "BubbleColumnDownwards" | "BubblePop" | "BubbleUpInside" | "BubbleDownInside" | "HurtBaby" | "DeathBaby" | "StepBaby" | "SpawnBaby" | "Born" | "TurtleEggBreak" | "TurtleEggCrack" | "TurtleEggHatched" | "LayEgg" | "TurtleEggAttacked" | "BeaconActivate" | "BeaconAmbient" | "BeaconDeactivate" | "BeaconPower" | "ConduitActivate" | "ConduitAmbient" | "ConduitAttack" | "ConduitDeactivate" | "ConduitShort" | "Swoop" | "BambooSaplingPlace" | "PreSneeze" | "Sneeze" | "AmbientTame" | "Scared" | "ScaffoldingClimb" | "CrossbowLoadingStart" | "CrossbowLoadingMiddle" | "CrossbowLoadingEnd" | "CrossbowShoot" | "CrossbowQuickChargeStart" | "CrossbowQuickChargeMiddle" | "CrossbowQuickChargeEnd" | "AmbientAggressive" | "AmbientWorried" | "CantBreed" | "ShieldBlock" | "LecternBookPlace" | "GrindstoneUse" | "Bell" | "CampfireCrackle" | "Roar" | "Stun" | "SweetBerryBushHurt" | "SweetBerryBushPick" | "CartographyTableUse" | "StonecutterUse" | "ComposterEmpty" | "ComposterFill" | "ComposterFillLayer" | "ComposterReady" | "BarrelOpen" | "BarrelClose" | "RaidHorn" | "LoomUse" | "AmbientInRaid" | "UicartographyTableUse" | "UistonecutterUse" | "UiloomUse" | "SmokerUse" | "BlastFurnaceUse" | "SmithingTableUse" | "Screech" | "Sleep" | "FurnaceUse" | "MooshroomConvert" | "MilkSuspiciously" | "Celebrate" | "JumpPrevent" | "AmbientPollinate" | "BeehiveDrip" | "BeehiveEnter" | "BeehiveExit" | "BeehiveWork" | "BeehiveShear" | "HoneybottleDrink" | "AmbientCave" | "Retreat" | "ConvertToZombified" | "Admire" | "StepLava" | "Tempt" | "Panic" | "Angry" | "AmbientMoodWarpedForest" | "AmbientMoodSoulsandValley" | "AmbientMoodNetherWastes" | "AmbientMoodBasaltDeltas" | "AmbientMoodCrimsonForest" | "RespawnAnchorCharge" | "RespawnAnchorDeplete" | "RespawnAnchorSetSpawn" | "RespawnAnchorAmbient" | "SoulEscapeQuiet" | "SoulEscapeLoud" | "RecordPigstep" | "LinkCompassToLodestone" | "UseSmithingTable" | "EquipNetherite" | "AmbientLoopWarpedForest" | "AmbientLoopSoulsandValley" | "AmbientLoopNetherWastes" | "AmbientLoopBasaltDeltas" | "AmbientLoopCrimsonForest" | "AmbientAdditionWarpedForest" | "AmbientAdditionSoulsandValley" | "AmbientAdditionNetherWastes" | "AmbientAdditionBasaltDeltas" | "AmbientAdditionCrimsonForest" | "SculkSensorPowerOn" | "SculkSensorPowerOff" | "BucketFillPowderSnow" | "BucketEmptyPowderSnow" | "PointedDripstoneCauldronDripWater" | "PointedDripstoneCauldronDripLava" | "PointedDripstoneDripWater" | "PointedDripstoneDripLava" | "CaveVinesPickBerries" | "BigDripleafTiltDown" | "BigDripleafTiltUp" | "CopperWaxOn" | "CopperWaxOff" | "Scrape" | "PlayerHurtDrown" | "PlayerHurtOnFire" | "PlayerHurtFreeze" | "UseSpyglass" | "StopUsingSpyglass" | "AmethystBlockChime" | "AmbientScreamer" | "HurtScreamer" | "DeathScreamer" | "MilkScreamer" | "JumpToBlock" | "PreRam" | "PreRamScreamer" | "RamImpact" | "RamImpactScreamer" | "SquidInkSquirt" | "GlowSquidInkSquirt" | "ConvertToStray" | "CakeAddCandle" | "ExtinguishCandle" | "AmbientCandle" | "BlockClick" | "BlockClickFail" | "SculkCatalystBloom" | "SculkShriekerShriek" | "WardenNearbyClose" | "WardenNearbyCloser" | "WardenNearbyClosest" | "WardenSlightlyAngry" | "RecordOtherside" | "Tongue" | "CrackIronGolem" | "RepairIronGolem" | "Listening" | "Heartbeat" | "HornBreak" | "_" | "SculkSpread" | "SculkCharge" | "SculkSensorPlace" | "SculkShriekerPlace" | "GoatCall0" | "GoatCall1" | "GoatCall2" | "GoatCall3" | "GoatCall4" | "GoatCall5" | "GoatCall6" | "GoatCall7" | "GoatCall8" | "GoatCall9" | "GoatHarmony0" | "GoatHarmony1" | "GoatHarmony2" | "GoatHarmony3" | "GoatHarmony4" | "GoatHarmony5" | "GoatHarmony6" | "GoatHarmony7" | "GoatHarmony8" | "GoatHarmony9" | "GoatMelody0" | "GoatMelody1" | "GoatMelody2" | "GoatMelody3" | "GoatMelody4" | "GoatMelody5" | "GoatMelody6" | "GoatMelody7" | "GoatMelody8" | "GoatMelody9" | "GoatBass0" | "GoatBass1" | "GoatBass2" | "GoatBass3" | "GoatBass4" | "GoatBass5" | "GoatBass6" | "GoatBass7" | "GoatBass8" | "GoatBass9" | "ImitateWarden" | "ListeningAngry" | "ItemGiven" | "ItemTaken" | "Disappeared" | "Reappeared" | "DrinkMilk" | "FrogspawnHatched" | "LaySpawn" | "FrogspawnBreak" | "SonicBoom" | "SonicCharge" | "SoundeventItemThrown" | "Record5" | "ConvertToFrog" | "RecordPlaying" | "EnchantingTableUse" | "StepSand" | "DashReady" | "BundleDropContents" | "BundleInsert" | "BundleRemoveOne" | "PressurePlateClickOff" | "PressurePlateClickOn" | "ButtonClickOff" | "ButtonClickOn" | "DoorOpen" | "DoorClose" | "TrapdoorOpen" | "TrapdoorClose" | "FenceGateOpen" | "FenceGateClose" | "Insert" | "Pickup" | "InsertEnchanted" | "PickupEnchanted" | "Brush" | "BrushCompleted" | "ShatterDecoratedPot" | "BreakDecoratedPot" | "SnifferEggCrack" | "SnifferEggHatched" | "WaxedSignInteractFail" | "RecordRelic" | "Bump" | "PumpkinCarve" | "ConvertHuskToZombie" | "PigDeath" | "HoglinZombified" | "AmbientUnderwaterEnter" | "AmbientUnderwaterExit" | "BottleFill" | "BottleEmpty" | "CrafterCraft" | "CrafterFail" | "DecoratedPotInsert" | "DecoratedPotInsertFail" | "CrafterDisableSlot" | "TrialSpawnerOpenShutter" | "TrialSpawnerEjectItem" | "TrialSpawnerDetectPlayer" | "TrialSpawnerSpawnMob" | "TrialSpawnerCloseShutter" | "TrialSpawnerAmbient" | "CopperBulbTurnOn" | "CopperBulbTurnOff" | "AmbientInAir" | "BreezeWindChargeBurst" | "ImitateBreeze" | "ArmadilloBrush" | "ArmadilloScuteDrop" | "EquipWolf" | "UnequipWolf" | "Reflect" | "VaultOpenShutter" | "VaultCloseShutter" | "VaultEjectItem" | "VaultInsertItem" | "VaultInsertItemFail" | "VaultAmbient" | "VaultActivate" | "VaultDeactive" | "HurtReduced" | "WindChargeBurst" | "ImitateBogged" | "WolfArmourCrack" | "WolfArmourBreak" | "WolfArmourRepair" | "MaceSmashAir" | "MaceSmashGround" | "TrialSpawnerChargeActivate" | "TrialSpawnerAmbientOminous" | "OminiousItemSpawnerSpawnItem" | "OminousBottleEndUse" | "MaceHeavySmashGround" | "OminousItemSpawnerSpawnItemBegin" | "ApplyEffectBadOmen" | "ApplyEffectRaidOmen" | "ApplyEffectTrialOmen" | "OminousItemSpawnerAboutToSpawnItem" | "RecordCreator" | "RecordCreatorMusicBox" | "RecordPrecipice" | "VaultRejectRewardedPlayer" | "ImitateDrowned" | "ImitateCreaking" | "BundleInsertFailed" | "SpongeAbsorb" | "BlockCreakingHeartTrail" | "CreakingHeartSpawn" | "Activate" | "Deactivate" | "Freeze" | "Unfreeze" | "Open" | "OpenLong" | "Close" | "CloseLong" | "ImitatePhantom" | "ImitateZoglin" | "ImitateGuardian" | "ImitateRavager" | "ImitatePillager" | "PlaceInWater" | "StateChange" | "ImitateHappyGhast" | "UniqueGeneric" | "RecordTears" | "TheEndLightFlash" | "LeadLeash" | "LeadUnleash" | "LeadBreak" | "Unsaddle" | "EquipCopper" | "RecordLavaChicken" | "PlaceItem" | "SingleItemSwap" | "MultiItemSwap" | "ItemEnchantLunge1" | "ItemEnchantLunge2" | "ItemEnchantLunge3" | "AttackCritical" | "ItemSpearAttackHit" | "ItemSpearAttackMiss" | "ItemWoodenSpearAttackHit" | "ItemWoodenSpearAttackMiss" | "ImitateParched" | "ImitateCamelHusk" | "ItemSpearUse" | "ItemWoodenSpearUse" | "SaddleInWater" | "ItemStoneSpearAttackHit" | "ItemIronSpearAttackHit" | "ItemCopperSpearAttackHit" | "ItemGoldenSpearAttackHit" | "ItemDiamondSpearAttackHit" | "ItemNetheriteSpearAttackHit" | "ItemStoneSpearAttackMiss" | "ItemIronSpearAttackMiss" | "ItemCopperSpearAttackMiss" | "ItemGoldenSpearAttackMiss" | "ItemDiamondSpearAttackMiss" | "ItemNetheriteSpearAttackMiss" | "ItemStoneSpearUse" | "ItemIronSpearUse" | "ItemCopperSpearUse" | "ItemGoldenSpearUse" | "ItemDiamondSpearUse" | "ItemNetheriteSpearUse" | "PauseGrowth" | "ResetGrowth" | "PushedByPlayer" | "Bounce" | "SlimeLanding" | "AbsorbBlock" | "EjectBlock" | "GeyserEruptionStart" | "GeyserEruptionActive" | "RecordBounce" | "BucketFillLandAnimal" | "BucketEmptyLandAnimal" | "GeyserContinuousEruptionStart" | "GeyserContinuousEruptionActive" | "Mount" | "Dismount" | "StrawBedBreakLeave" | "ConvertToFrostbite" | "ConvertToZombie" | "Crack" | "IceBallThrow" | "RecordFlurry" | "ImitateFrostbite" | "Undefined";
export type ServerSoundHandle = bigint;
export type SoundEventIdentifier = ProtocolString;
export type LegacyEntityType = "chicken" | "cow" | "pig" | "sheep" | "wolf" | "villager" | "mooshroom" | "squid" | "rabbit" | "bat" | "iron_golem" | "snow_golem" | "ocelot" | "horse" | "donkey" | "mule" | "skeleton_horse" | "zombie_horse" | "polar_bear" | "llama" | "parrot" | "dolphin" | "zombie" | "creeper" | "skeleton" | "spider" | "zombie_pigman" | "slime" | "enderman" | "silverfish" | "cave_spider" | "ghast" | "magma_cube" | "blaze" | "zombie_villager" | "witch" | "stray" | "husk" | "wither_skeleton" | "guardian" | "elder_guardian" | "npc" | "wither" | "ender_dragon" | "shulker" | "endermite" | "agent" | "vindicator" | "phantom" | "armor_stand" | "tripod_camera" | "player" | "item" | "tnt" | "falling_block" | "moving_block" | "xp_bottle" | "xp_orb" | "eye_of_ender_signal" | "ender_crystal" | "fireworks_rocket" | "thrown_trident" | "turtle" | "cat" | "shulker_bullet" | "fishing_hook" | "chalkboard" | "dragon_fireball" | "arrow" | "snowball" | "egg" | "painting" | "minecart" | "fireball" | "splash_potion" | "ender_pearl" | "leash_knot" | "wither_skull" | "boat" | "wither_skull_dangerous" | "lightning_bolt" | "small_fireball" | "area_effect_cloud" | "hopper_minecart" | "tnt_minecart" | "chest_minecart" | "command_block_minecart" | "lingering_potion" | "llama_spit" | "evocation_fang" | "evocation_illager" | "vex" | "ice_bomb" | "balloon" | "pufferfish" | "salmon" | "drowned" | "tropicalfish" | "cod" | "panda";
export type DeviceOS = "Undefined" | "Android" | "IOS" | "OSX" | "FireOS" | "GearVR" | "Hololens" | "Win10" | "Win32" | "Dedicated" | "TVOS" | "Orbis" | "NintendoSwitch" | "Xbox" | "WindowsPhone" | "Linux";
export type AbilitySet = {
  build: boolean;
  mine: boolean;
  doors_and_switches: boolean;
  open_containers: boolean;
  attack_players: boolean;
  attack_mobs: boolean;
  operator_commands: boolean;
  teleport: boolean;
  invulnerable: boolean;
  flying: boolean;
  may_fly: boolean;
  instant_build: boolean;
  lightning: boolean;
  fly_speed: boolean;
  walk_speed: boolean;
  muted: boolean;
  world_builder: boolean;
  no_clip: boolean;
  privileged_builder: boolean;
  vertical_fly_speed: boolean;
  count: boolean;
};
export type AbilityLayers = {
  type: "cache" | "base" | "spectator" | "commands" | "editor" | "loading_screen";
  allowed: AbilitySet;
  enabled: AbilitySet;
  fly_speed: number;
  vertical_fly_speed: number;
  walk_speed: number;
};
export type CameraPresets = {
  name: ProtocolString;
  parent: ProtocolString;
  position: Vec3fopts;
  rotation: Vec2fopts;
  rotation_speed: number | undefined;
  snap_to_target: boolean | undefined;
  horizontal_rotation_limit: Vec2f | undefined;
  vertical_rotation_limit: Vec2f | undefined;
  continue_targeting: boolean | undefined;
  tracking_radius: number | undefined;
  offset: Vec2f | undefined;
  entity_offset: Vec3f | undefined;
  radius: number | undefined;
  yaw_limit_min: number | undefined;
  yaw_limit_max: number | undefined;
  audio_listener: number | undefined;
  player_effects: boolean | undefined;
  aim_assist: ({
  preset_id: ProtocolString | undefined;
  target_mode: ("angle" | "distance") | undefined;
  angle: Vec2f | undefined;
  distance: number | undefined;
}) | undefined;
  control_scheme: ("locked_player_relative_strafe" | "camera_relative" | "camera_relative_strafe" | "player_relative" | "player_relative_strafe") | undefined;
  apply_inherited_starting_rotation: boolean;
  starting_rotation: Vec2f | undefined;
};
export type CameraRotationOption = {
  value: Vec3f;
  time: number;
  has_ease_type: boolean;
  ease_type: ProtocolString;
};
export type CameraSplineInstruction = {
  total_time: number;
  has_spline_type: boolean;
  spline_type: ProtocolString;
  curve: Vec3f[];
  progress_key_frames: CameraProgressOption[];
  rotation_options: CameraRotationOption[];
  spline_identifier: ProtocolString | undefined;
  load_from_json: boolean | undefined;
};
export type CameraProgressOption = {
  value: number;
  time: number;
  has_ease_type: boolean;
  ease_type: ProtocolString;
};
export type CameraSplineDefinition = {
  name: ProtocolString;
  total_time: number;
  spline_type: ProtocolString | undefined;
  control_points: Vec3f[];
  progress_key_frames: CameraProgressOption[];
  rotation_key_frames: CameraRotationOption[];
};
export type CameraAimAssistActorPriorityData = {
  preset_index: number;
  category_index: number;
  actor_index: number;
  priority: number;
};
export type MemoryCategoryCounter = {
  category: "unknown" | "invalid_size_unknown" | "actor" | "actor_animation" | "actor_rendering" | "block_ticking_queues" | "biome_storage" | "blobs" | "cereal" | "circuit_system" | "client" | "commands" | "db_storage" | "debug" | "documentation" | "ecs_systems" | "fmod" | "fonts" | "im_gui" | "input" | "json_ui" | "json_ui_control_factory_json" | "json_ui_control_tree" | "json_ui_control_tree_control_element" | "json_ui_control_tree_populate_data_binding" | "json_ui_control_tree_populate_focus" | "json_ui_control_tree_populate_layout" | "json_ui_control_tree_populate_other" | "json_ui_control_tree_populate_sprite" | "json_ui_control_tree_populate_text" | "json_ui_control_tree_populate_tts" | "json_ui_control_tree_visibility" | "json_ui_create_ui" | "json_ui_defs" | "json_ui_layout_manager" | "json_ui_layout_manager_remove_dependencies" | "json_ui_layout_manager_init_variable" | "languages" | "level" | "level_structures" | "level_chunk" | "level_chunk_gen" | "level_chunk_gen_thread_local" | "light_volume_manager" | "network" | "marketplace" | "material_dragon_compiled_definition" | "material_dragon_material" | "material_dragon_resource" | "material_dragon_uniform_map" | "material_render_material" | "material_render_material_group" | "material_variation_manager" | "molang" | "ore_ui" | "ore_ui_client" | "persona_pieces" | "persona_animations" | "persona_characters" | "persona_skin_packs" | "persona_repo" | "player" | "render_chunk" | "render_chunk_index_buffer" | "render_chunk_vertex_buffer" | "rendering" | "rendering_bgfx_init" | "rendering_bgfx_start_frame" | "rendering_block_tessellator" | "rendering_end_frame" | "rendering_graphics_tasks_init" | "rendering_library" | "rendering_polygon_operator_pool" | "rendering_pbr_texture_data" | "rendering_render_registry" | "rendering_setup" | "rendering_vertices" | "request_log" | "resource_packs" | "sound" | "sub_chunk_biome_data" | "sub_chunk_block_data" | "sub_chunk_light_data" | "textures" | "weather_renderer" | "world_generator" | "tasks" | "test" | "test_load_test_tags" | "scripting" | "scripting_runtime" | "scripting_context" | "scripting_context_bindings_mc" | "scripting_context_bindings_gt" | "scripting_context_run" | "data_driven_ui" | "data_driven_ui_defs" | "gameface" | "gameface_system" | "gameface_dom" | "gameface_css" | "gameface_display" | "gameface_temp_allocator" | "gameface_pool_allocator" | "gameface_dump" | "gameface_media" | "gameface_json" | "gameface_script_engine" | "gameface_script" | "gameface_layout" | "executable";
  bytes: bigint;
};
export type VoxelCells = {
  x_size: number;
  y_size: number;
  z_size: number;
  storage: number[];
};
export type VoxelShape = {
  cells: VoxelCells;
  x_coordinates: number[];
  y_coordinates: number[];
  z_coordinates: number[];
};
export type VoxelShapeNameEntry = {
  name: ProtocolString;
  id: number;
};
export type GatheringJoinInfo = {
  experience_id: string;
  experience_name: ProtocolString;
  experience_world_id: string | undefined;
  experience_world_name: ProtocolString | undefined;
  creator_id: ProtocolString;
  target_id: string | undefined;
  scenario_id: ProtocolString | undefined;
  server_id: ProtocolString | undefined;
};
export type StoreEntryPointInfo = {
  store_id: ProtocolString;
  store_name: ProtocolString;
};
export type PresenceInfo = {
  experience_name: ProtocolString | undefined;
  world_name: ProtocolString | undefined;
  rich_presence_id: ProtocolString | undefined;
};
export type ServerJoinInformation = {
  has_gathering_info: boolean;
  gathering_info: GatheringJoinInfo;
  store_entry_point_info: StoreEntryPointInfo | undefined;
  presence_info: PresenceInfo | undefined;
  managed_chat_join_info: {
  enabled: boolean;
} | undefined;
};
export type DisconnectFailReason = "unknown" | "cant_connect_no_internet" | "no_permissions" | "unrecoverable_error" | "third_party_blocked" | "third_party_no_internet" | "third_party_bad_ip" | "third_party_no_server_or_server_locked" | "version_mismatch" | "skin_issue" | "invite_session_not_found" | "edu_level_settings_missing" | "local_server_not_found" | "legacy_disconnect" | "user_leave_game_attempted" | "platform_locked_skins_error" | "realms_world_unassigned" | "realms_server_cant_connect" | "realms_server_hidden" | "realms_server_disabled_beta" | "realms_server_disabled" | "cross_platform_disallowed" | "cant_connect" | "session_not_found" | "client_settings_incompatible_with_server" | "server_full" | "invalid_platform_skin" | "edition_version_mismatch" | "edition_mismatch" | "level_newer_than_exe_version" | "no_fail_occurred" | "banned_skin" | "timeout" | "server_not_found" | "outdated_server" | "outdated_client" | "no_premium_platform" | "multiplayer_disabled" | "no_wifi" | "world_corruption" | "no_reason" | "disconnected" | "invalid_player" | "logged_in_other_location" | "server_id_conflict" | "not_allowed" | "not_authenticated" | "invalid_tenant" | "unknown_packet" | "unexpected_packet" | "invalid_command_request_packet" | "host_suspended" | "login_packet_no_request" | "login_packet_no_cert" | "missing_client" | "kicked" | "kicked_for_exploit" | "kicked_for_idle" | "resource_pack_problem" | "incompatible_pack" | "out_of_storage" | "invalid_level" | "disconnect_packet_deprecated" | "block_mismatch" | "invalid_heights" | "invalid_widths" | "connection_lost" | "zombie_connection" | "shutdown" | "reason_not_set" | "loading_state_timeout" | "resource_pack_loading_failed" | "searching_for_session_loading_screen_failed" | "conn_protocol_version" | "subsystem_status_error" | "empty_auth_from_discovery" | "empty_url_from_discovery" | "expired_auth_from_discovery" | "unknown_signal_service_sign_in_failure" | "xbl_join_lobby_failure" | "unspecified_client_instance_disconnection" | "conn_session_not_found" | "conn_create_peer_connection" | "conn_ice" | "conn_connect_request" | "conn_connect_response" | "conn_negotiation_timeout" | "conn_inactivity_timeout" | "stale_connection_being_replaced" | "realms_session_not_found" | "bad_packet" | "conn_failed_to_create_offer" | "conn_failed_to_create_answer" | "conn_failed_to_set_local_description" | "conn_failed_to_set_remote_description" | "conn_negotiation_timeout_waiting_for_response" | "conn_negotiation_timeout_waiting_for_accept" | "conn_incoming_connection_ignored" | "conn_signaling_parsing_failure" | "conn_signaling_unknown_error" | "conn_signaling_unicast_delivery_failed" | "conn_signaling_broadcast_delivery_failed" | "conn_signaling_generic_delivery_failed" | "editor_mismatch_editor_world" | "editor_mismatch_vanilla_world" | "world_transfer_not_primary_client" | "server_shutdown" | "game_setup_cancelled" | "game_setup_failed" | "no_venue" | "conn_signalling_sign_in_failed" | "session_access_denied" | "service_sign_in_issue" | "conn_no_signaling_channel" | "conn_not_logged_in" | "conn_client_signalling_error" | "sub_client_login_disabled" | "deep_link_trying_to_open_demo_world_while_signed_in" | "async_join_task_denied" | "realms_timeline_required" | "guest_withough_host" | "failed_to_join_experience" | "nethernet_data_channel_closed" | "discovery_environment_mismatch" | "host_without_keys" | "host_signed_out" | "script_watchdog_exception" | "script_memory_limit_exceeded" | "storage_low_during_gameplay" | "storage_full_during_gameplay" | "level_storage_corruption" | "edition_mismatch_vanilla_to_edu" | "edition_mismatch_edu_to_vanilla" | "editor_mismatch_editor_to_vanilla" | "editor_mismatch_vanilla_to_editor" | "deny_listed" | "nonce_missing" | "nonce_not_found" | "nonce_expired" | "nonce_not_valid" | "host_disconnected" | "editor_join_intent_policy_failure" | "nethernet_identity_not_allowed" | "invalid_name" | "expired_token" | "host_accepts_no_type_of_auth" | "not_authenticated_fast_fail" | "editor_not_allowed" | "missing_structure_data" | "unsupported_transport" | "sub_client_login_not_bound" | "session_runtime_error" | "session_invalid_response" | "session_network_error" | "session_service_error" | "session_service_unavailable" | "session_throttled" | "session_request_rejected" | "session_unknown_error" | "broken_data";
export type FullContainerName = {
  container_id: ContainerSlotType;
  dynamic_container_id: number | undefined;
};
export type MovementEffectType = "GLIDE_BOOST" | "GEYSER_BOOST" | "invalid";
export type BiomeDefinition = {
  name_index: number;
  biome_id: number;
  temperature: number;
  downfall: number;
  snow_foliage: number;
  depth: number;
  scale: number;
  map_water_colour: number;
  rain: boolean;
  tags: number[] | undefined;
  chunk_generation: BiomeChunkGeneration | undefined;
};
export type BiomeChunkGeneration = {
  climate: BiomeClimate | undefined;
  consolidated_features: BiomeConsolidatedFeature[] | undefined;
  mountain_parameters: BiomeMountainParameters | undefined;
  surface_material_adjustments: BiomeElementData[] | undefined;
  overworld_rules: BiomeOverworldRules | undefined;
  multi_noise_rules: BiomeMultiNoiseRules | undefined;
  legacy_rules: BiomeConditionalTransformation[] | undefined;
  replacements_data: BiomeReplacementData[] | undefined;
  has_village_type: boolean;
  village_type: number;
  surface_builder_data: BiomeSurfaceBuilder | undefined;
  sub_surface_builder_data: BiomeSurfaceBuilder | undefined;
};
export type BiomeSurfaceBuilder = {
  surface_materials: BiomeSurfaceMaterial | undefined;
  has_default_overworld_surface: boolean;
  has_swamp_surface: boolean;
  has_frozen_ocean_surface: boolean;
  has_end_surface: boolean;
  mesa_surface: BiomeMesaSurface | undefined;
  capped_surface: BiomeCappedSurface | undefined;
  noise_gradient_surface: BiomeNoiseGradientSurface | undefined;
};
export type BiomeNoiseGradientSurface = {
  non_replaceable_blocks: number[];
  gradient_blocks: BiomeNoiseBlockSpecifier[];
  noise_seed: ProtocolString;
  first_octave: number;
  amplitudes: number[];
};
export type BiomeNoiseBlockSpecifier = {
  noise: ProtocolString;
  threshold: number;
  min: number;
  max: number;
  block: number;
};
export type BiomeClimate = {
  temperature: number;
  downfall: number;
  snow_accumulation_min: number;
  snow_accumulation_max: number;
};
export type BiomeMountainParameters = {
  steep_block: number;
  north_slopes: boolean;
  south_slopes: boolean;
  west_slopes: boolean;
  east_slopes: boolean;
  top_slide_enabled: boolean;
};
export type BiomeSurfaceMaterial = {
  top_block: number;
  mid_block: number;
  sea_floor_block: number;
  foundation_block: number;
  sea_block: number;
  sea_floor_depth: number;
};
export type BiomeMesaSurface = {
  clay_material: number;
  hard_clay_material: number;
  bryce_pillars: boolean;
  has_forest: boolean;
};
export type BiomeCappedSurface = {
  floor_blocks: number[];
  ceiling_blocks: number[];
  sea_block: number | undefined;
  foundation_block: number | undefined;
  beach_block: number | undefined;
};
export type BiomeMultiNoiseRules = {
  temperature: number;
  humidity: number;
  altitude: number;
  weirdness: number;
  weight: number;
};
export type BiomeWeight = {
  biome: number;
  weight: number;
};
export type BiomeTemperatureWeight = {
  temperature: number;
  weight: number;
};
export type BiomeConsolidatedFeature = {
  scatter: BiomeScatterParameter;
  feature: number;
  identifier: number;
  pass: number;
  can_use_internal: boolean;
};
export type BiomeScatterParameter = {
  coordinates: BiomeCoordinate[];
  evaluation_order: "xyz" | "xzy" | "yxz" | "yzx" | "zxy" | "zyx";
  chance_percent_type: number;
  chance_percent: number;
  chance_numerator: number;
  chance_denominator: number;
  iterations_type: number;
  iterations: number;
};
export type BiomeCoordinate = {
  min_value_type: number;
  min_value: number;
  max_value_type: number;
  max_value: number;
  grid_offset: number;
  grid_step_size: number;
  distribution: "single_valued" | "uniform" | "gaussian" | "inverse_gaussian" | "fixed_grid" | "jittered_grid" | "triangle";
};
export type BiomeElementData = {
  noise_frequency_scale: number;
  noise_lower_bound: number;
  noise_upper_bound: number;
  height_min_type: number;
  height_min: number;
  height_max_type: number;
  height_max: number;
  adjusted_materials: BiomeSurfaceMaterial;
};
export type BiomeOverworldRules = {
  hills_transformations: BiomeWeight[];
  mutate_transformations: BiomeWeight[];
  river_transformations: BiomeWeight[];
  shore_transformations: BiomeWeight[];
  pre_hills_edge_transformations: BiomeConditionalTransformation[];
  post_shore_edge_transformations: BiomeConditionalTransformation[];
  climate_transformations: BiomeTemperatureWeight[];
};
export type BiomeConditionalTransformation = {
  weighted_biomes: BiomeWeight[];
  condition_json: number;
  min_passing_neighbours: number;
};
export type BiomeReplacementData = {
  biome: number;
  dimension: number;
  target_biomes: number[];
  amount: number;
  noise_frequency_scale: number;
  replacement_index: number;
};
export type EaseType = "Linear" | "Spring" | "InQuad" | "OutQuad" | "InOutQuad" | "InCubic" | "OutCubic" | "InOutCubic" | "InQuart" | "OutQuart" | "InOutQuart" | "InQuint" | "OutQuint" | "InOutQuint" | "InSine" | "OutSine" | "InOutSine" | "InExpo" | "OutExpo" | "InOutExpo" | "InCirc" | "OutCirc" | "InOutCirc" | "InBounce" | "OutBounce" | "InOutBounce" | "InBack" | "OutBack" | "InOutBack" | "InElastic" | "OutElastic" | "InOutElastic" | "InverseLerp";
export type ParameterKeyframeValue = {
  time: number;
  value: Vec3f;
};
export type GraphicsOverrideParameterType = "sky_zenith_color" | "sky_horizon_color" | "horizon_blend_min" | "horizon_blend_max" | "horizon_blend_start" | "horizon_blend_mie_start" | "rayleigh_strength" | "sun_mie_strength" | "moon_mie_strength" | "sun_glare_shape" | "chlorophyll" | "cdom" | "suspended_sediment" | "waves_depth" | "waves_frequency" | "waves_frequency_scaling" | "waves_speed" | "waves_speed_scaling" | "waves_shape" | "waves_octaves" | "waves_mix" | "waves_pull" | "waves_direction_increment" | "midtones_contrast" | "highlights_contrast" | "shadows_contrast" | "highlights_gain" | "highlights_gamma" | "highlights_offset" | "highlights_saturation" | "midtones_gain" | "midtones_gamma" | "midtones_offset" | "midtones_saturation" | "shadows_gain" | "shadows_gamma" | "shadows_offset" | "shadows_saturation" | "highlights_min" | "shadows_max" | "temperature" | "sun_color" | "sun_illuminance" | "moon_color" | "moon_illuminance" | "flash_color" | "flash_illuminance" | "ambient_color" | "ambient_illuminance" | "emissive_desaturation" | "sky_intensity" | "orbital_offset_degrees";
export type DebugMarkerData = {
  text: ProtocolString;
  position: Vec3f;
  color: number;
  duration: bigint;
};
export type DataStorePropertyValue = {
  type: "double" | "bool" | "string";
  value: number | boolean | ProtocolString;
};
export type DataStoreChangeEntry = {
  change_type: "update";
  name: ProtocolString;
  data: DataStorePropertyValue;
  update_count: number;
} | {
  change_type: "change";
  name: ProtocolString;
  update_count: number;
  new_value: DataStorePropertyValue;
} | {
  change_type: "removal";
  name: ProtocolString;
};
export type WaypointWorldPosition = {
  position: Vec3f;
  dimension_id: number;
};
export type Waypoint = {
  update_flags: number;
  visible: boolean | undefined;
  world_position: WaypointWorldPosition | undefined;
  texture_path: ProtocolString | undefined;
  icon_size: Vec2f | undefined;
  color: number | undefined;
  client_position_authority: boolean | undefined;
  actor_unique_id: bigint | undefined;
};
export type LocatorBarWaypoint = {
  group_handle: string;
  waypoint: Waypoint;
  action: "none" | "add" | "remove" | "update";
};
export type SyncWorldClockStateData = {
  clock_id: bigint;
  time: number;
  paused: boolean;
};
export type TimeMarkerData = {
  id: bigint;
  name: ProtocolString;
  time: number;
  period: number | undefined;
};
export type WorldClockData = {
  id: bigint;
  name: ProtocolString;
  time: number;
  paused: boolean;
  time_markers: TimeMarkerData[];
};
export type AttributeLayerSettings = {
  priority: number;
  weight_type: "float";
  float_weight: number;
  enabled: boolean;
  transitions_paused: boolean;
} | {
  priority: number;
  weight_type: "string";
  string_weight: ProtocolString;
  enabled: boolean;
  transitions_paused: boolean;
};
export type AttributeData = {
  type: "bool";
  bool_value: boolean;
  bool_operation: ProtocolString;
} | {
  type: "float";
  float_value: number;
  float_operation: ProtocolString;
  float_constraint_min: number | undefined;
  float_constraint_max: number | undefined;
} | {
  type: "colour";
  colour_value: number;
  colour_operation: ProtocolString;
} | {
  type: "string";
  string_value: ProtocolString;
  string_operation: ProtocolString;
};
export type EnvironmentAttributeData = {
  attribute_name: ProtocolString;
  payload_type: "constant";
  attribute: AttributeData;
} | {
  attribute_name: ProtocolString;
  payload_type: "transition";
  from_attribute: AttributeData;
  to_attribute: AttributeData;
  total_transition_ticks: number;
  current_transition_ticks: number;
  ease_type: EaseType;
  clock_name: ProtocolString;
} | {
  attribute_name: ProtocolString;
  payload_type: "noise_transition";
  from_attribute: AttributeData;
  to_attribute: AttributeData;
  total_transition_ticks: number;
  current_transition_ticks: number;
  ease_type: EaseType;
  clock_name: ProtocolString;
  local_transition_ticks: number;
  noise_name: ProtocolString;
  noise_alignment: {
  type: "min_local_transition_end";
  value: number;
};
};
export type AttributeLayerData = {
  name: ProtocolString;
  dimension_id: number;
  settings: AttributeLayerSettings;
  environment_attributes: EnvironmentAttributeData[];
};
export type EntityDiagnosticTimingInfo = {
  display_name: ProtocolString;
  entity: ProtocolString;
  duration_nanos: bigint;
  percent_of_total: number;
  position: Vec3f | undefined;
  dimension: ProtocolString | undefined;
};
export type SystemDiagnosticTimingInfo = {
  display_name: ProtocolString;
  system_index: bigint;
  duration_nanos: bigint;
  percent_of_total: number;
};
export type SystemCategory = {
  category_name: ProtocolString;
  system_index: bigint;
};
export type WhiskerScopeDataSummary = {
  label: ProtocolString;
  indentation: ProtocolString;
  total_high_cost_ns: bigint;
  total_mid_cost_ns: bigint;
  total_low_cost_ns: bigint;
};
export type PrimitiveShape = {
  network_id: bigint;
  type: ("line" | "box" | "sphere" | "circle" | "text" | "arrow" | "cylinder" | "pyramid" | "ellipsoid" | "cone") | undefined;
  location: Vec3f | undefined;
  scale: number | undefined;
  rotation: Vec3f | undefined;
  total_time_left: number | undefined;
  max_render_distance: number | undefined;
  color: number | undefined;
  dimension_id: number | undefined;
  attached_to_entity_id: bigint | undefined;
  extra_shape_data: ShapeLine | ShapeBox | ShapeSphere | ShapeCircle | ShapeText | ShapeArrow;
};
export type ShapeLine = {
  end_location: Vec3f;
};
export type ShapeBox = {
  box_bound: Vec3f;
};
export type ShapeSphere = {
  segment_count: number | undefined;
};
export type ShapeCircle = {
  segment_count: number | undefined;
};
export type ShapeText = {
  text: ProtocolString;
  use_rotation: boolean | undefined;
  background_color: number | undefined;
  depth_test: boolean | undefined;
  show_backface: boolean | undefined;
  show_backface_text: boolean | undefined;
};
export type ShapeArrow = {
  end_location: Vec3f;
  arrow_head_length: number;
  arrow_head_radius: number;
};
export type PartyInfo = {
  party_id: ProtocolString;
  party_leader: boolean;
};
export type HeightMap = number[][];
export type FurnaceOptions = {
  left_furnace_tab: number;
  filtering: boolean;
  layout: number;
};
export type McpePacket = {
  name: "login" | "play_status" | "server_to_client_handshake" | "client_to_server_handshake" | "disconnect" | "resource_packs_info" | "resource_pack_stack" | "resource_pack_client_response" | "text" | "set_time" | "start_game" | "add_player" | "add_entity" | "remove_entity" | "add_item_entity" | "server_post_move" | "take_item_entity" | "move_entity" | "move_player" | "rider_jump" | "update_block" | "add_painting" | "tick_sync" | "level_sound_event_old" | "level_event" | "block_event" | "entity_event" | "mob_effect" | "update_attributes" | "inventory_transaction" | "mob_equipment" | "mob_armor_equipment" | "interact" | "block_pick_request" | "entity_pick_request" | "player_action" | "hurt_armor" | "set_entity_data" | "set_entity_motion" | "set_entity_link" | "set_health" | "set_spawn_position" | "animate" | "respawn" | "container_open" | "container_close" | "player_hotbar" | "inventory_content" | "inventory_slot" | "container_set_data" | "crafting_data" | "crafting_event" | "gui_data_pick_item" | "adventure_settings" | "block_entity_data" | "player_input" | "level_chunk" | "set_commands_enabled" | "set_difficulty" | "change_dimension" | "set_player_game_type" | "player_list" | "simple_event" | "event" | "spawn_experience_orb" | "clientbound_map_item_data" | "map_info_request" | "request_chunk_radius" | "chunk_radius_update" | "game_rules_changed" | "camera" | "boss_event" | "show_credits" | "available_commands" | "command_request" | "command_block_update" | "command_output" | "update_trade" | "update_equipment" | "resource_pack_data_info" | "resource_pack_chunk_data" | "resource_pack_chunk_request" | "transfer" | "play_sound" | "stop_sound" | "set_title" | "add_behavior_tree" | "structure_block_update" | "show_store_offer" | "purchase_receipt" | "player_skin" | "sub_client_login" | "initiate_web_socket_connection" | "set_last_hurt_by" | "book_edit" | "npc_request" | "photo_transfer" | "modal_form_request" | "modal_form_response" | "server_settings_request" | "server_settings_response" | "show_profile" | "set_default_game_type" | "remove_objective" | "set_display_objective" | "set_score" | "lab_table" | "update_block_synced" | "move_entity_delta" | "set_scoreboard_identity" | "set_local_player_as_initialized" | "update_soft_enum" | "network_stack_latency" | "script_custom_event" | "spawn_particle_effect" | "available_entity_identifiers" | "level_sound_event_v2" | "network_chunk_publisher_update" | "biome_definition_list" | "level_sound_event" | "level_event_generic" | "lectern_update" | "video_stream_connect" | "client_cache_status" | "on_screen_texture_animation" | "map_create_locked_copy" | "structure_template_data_export_request" | "structure_template_data_export_response" | "update_block_properties" | "client_cache_blob_status" | "client_cache_miss_response" | "education_settings" | "emote" | "multiplayer_settings" | "settings_command" | "anvil_damage" | "completed_using_item" | "network_settings" | "player_auth_input" | "creative_content" | "player_enchant_options" | "item_stack_request" | "item_stack_response" | "player_armor_damage" | "code_builder" | "update_player_game_type" | "emote_list" | "position_tracking_db_broadcast" | "position_tracking_db_request" | "debug_info" | "packet_violation_warning" | "motion_prediction_hints" | "animate_entity" | "camera_shake" | "player_fog" | "correct_player_move_prediction" | "item_registry" | "filter_text_packet" | "primitive_shapes" | "sync_entity_property" | "simulation_type" | "npc_dialogue" | "edu_uri_resource_packet" | "create_photo" | "update_subchunk_blocks" | "photo_info_request" | "subchunk" | "subchunk_request" | "client_start_item_cooldown" | "script_message" | "code_builder_source" | "ticking_areas_load_status" | "dimension_data" | "agent_action" | "change_mob_property" | "lesson_progress" | "request_ability" | "request_permissions" | "toast_request" | "update_abilities" | "update_adventure_settings" | "death_info" | "editor_network" | "feature_registry" | "server_stats" | "request_network_settings" | "game_test_request" | "game_test_results" | "update_client_input_locks" | "client_cheat_ability" | "camera_presets" | "unlocked_recipes" | "camera_instruction" | "compressed_biome_definitions" | "trim_data" | "open_sign" | "agent_animation" | "refresh_entitlements" | "toggle_crafter_slot_request" | "set_player_inventory_options" | "set_hud" | "award_achievement" | "clientbound_close_form" | "serverbound_loading_screen" | "jigsaw_structure_data" | "current_structure_feature" | "serverbound_diagnostics" | "camera_aim_assist" | "container_registry_cleanup" | "movement_effect" | "set_movement_authority" | "camera_aim_assist_presets" | "client_camera_aim_assist" | "client_movement_prediction_sync" | "update_client_options" | "player_video_capture" | "player_update_entity_overrides" | "player_location" | "clientbound_controls_scheme" | "server_script_debug_drawer" | "serverbound_pack_setting_change" | "clientbound_data_store" | "graphics_override_parameter" | "serverbound_data_store" | "clientbound_data_driven_ui_show_screen" | "clientbound_data_driven_ui_close_screen" | "clientbound_data_driven_ui_reload" | "clientbound_texture_shift" | "voxel_shapes" | "camera_spline" | "camera_aim_assist_actor_priority" | "resource_packs_ready_for_validation" | "locator_bar" | "party_changed" | "serverbound_data_driven_screen_closed" | "sync_world_clocks" | "clientbound_attribute_layer_sync" | "server_store_info" | "server_presence_info" | "clientbound_update_sound_data" | "send_party_destination_cookie" | "party_destination_cookie_response" | "set_player_furnace_options" | "record_started" | "clientbound_matchmaking_state" | "serverbound_stonecutter_set_recipe" | "clientbound_stonecutter_set_recipe" | "serverbound_matchmaking_cancel" | "set_passenger_of_block" | "serverbound_cursor_item_drag" | "clientbound_play_audio_content" | "serverbound_register_audio_content" | "chat" | "serverbound_request_online_music_playback" | "clientbound_online_music_playback_response" | "player_toggle_armor_visibility_request" | "clientbound_music_playback_failure" | "virtual_container_open" | "virtual_container_close";
  params: PacketLogin | PacketPlayStatus | PacketServerToClientHandshake | PacketClientToServerHandshake | PacketDisconnect | PacketResourcePacksInfo | PacketResourcePackStack | PacketResourcePackClientResponse | PacketText | PacketSetTime | PacketStartGame | PacketAddPlayer | PacketAddEntity | PacketRemoveEntity | PacketAddItemEntity | PacketTakeItemEntity | PacketMoveEntity | PacketMovePlayer | PacketRiderJump | PacketUpdateBlock | PacketAddPainting | PacketTickSync | PacketLevelSoundEventOld | PacketLevelEvent | PacketBlockEvent | PacketEntityEvent | PacketMobEffect | PacketUpdateAttributes | PacketInventoryTransaction | PacketMobEquipment | PacketMobArmorEquipment | PacketInteract | PacketBlockPickRequest | PacketEntityPickRequest | PacketPlayerAction | PacketHurtArmor | PacketSetEntityData | PacketSetEntityMotion | PacketSetEntityLink | PacketSetHealth | PacketSetSpawnPosition | PacketAnimate | PacketRespawn | PacketContainerOpen | PacketContainerClose | PacketPlayerHotbar | PacketInventoryContent | PacketInventorySlot | PacketContainerSetData | PacketCraftingData | PacketCraftingEvent | PacketGuiDataPickItem | PacketAdventureSettings | PacketBlockEntityData | PacketPlayerInput | PacketLevelChunk | PacketSetCommandsEnabled | PacketSetDifficulty | PacketChangeDimension | PacketSetPlayerGameType | PacketPlayerList | PacketSimpleEvent | PacketEvent | PacketSpawnExperienceOrb | PacketClientboundMapItemData | PacketMapInfoRequest | PacketRequestChunkRadius | PacketChunkRadiusUpdate | PacketGameRulesChanged | PacketCamera | PacketBossEvent | PacketShowCredits | PacketAvailableCommands | PacketCommandRequest | PacketCommandBlockUpdate | PacketCommandOutput | PacketUpdateTrade | PacketUpdateEquipment | PacketResourcePackDataInfo | PacketResourcePackChunkData | PacketResourcePackChunkRequest | PacketTransfer | PacketPlaySound | PacketStopSound | PacketSetTitle | PacketAddBehaviorTree | PacketStructureBlockUpdate | PacketShowStoreOffer | PacketPurchaseReceipt | PacketPlayerSkin | PacketSubClientLogin | PacketInitiateWebSocketConnection | PacketSetLastHurtBy | PacketBookEdit | PacketNpcRequest | PacketPhotoTransfer | PacketModalFormRequest | PacketModalFormResponse | PacketServerSettingsRequest | PacketServerSettingsResponse | PacketShowProfile | PacketSetDefaultGameType | PacketRemoveObjective | PacketSetDisplayObjective | PacketSetScore | PacketLabTable | PacketUpdateBlockSynced | PacketMoveEntityDelta | PacketSetScoreboardIdentity | PacketSetLocalPlayerAsInitialized | PacketUpdateSoftEnum | PacketNetworkStackLatency | PacketScriptCustomEvent | PacketSpawnParticleEffect | PacketAvailableEntityIdentifiers | PacketLevelSoundEventV2 | PacketNetworkChunkPublisherUpdate | PacketBiomeDefinitionList | PacketLevelSoundEvent | PacketLevelEventGeneric | PacketLecternUpdate | PacketVideoStreamConnect | PacketClientCacheStatus | PacketOnScreenTextureAnimation | PacketMapCreateLockedCopy | PacketStructureTemplateDataExportRequest | PacketStructureTemplateDataExportResponse | PacketUpdateBlockProperties | PacketClientCacheBlobStatus | PacketClientCacheMissResponse | PacketEducationSettings | PacketEmote | PacketMultiplayerSettings | PacketSettingsCommand | PacketAnvilDamage | PacketCompletedUsingItem | PacketNetworkSettings | PacketPlayerAuthInput | PacketCreativeContent | PacketPlayerEnchantOptions | PacketItemStackRequest | PacketItemStackResponse | PacketPlayerArmorDamage | PacketCodeBuilder | PacketUpdatePlayerGameType | PacketEmoteList | PacketPositionTrackingDbRequest | PacketPositionTrackingDbBroadcast | PacketDebugInfo | PacketPacketViolationWarning | PacketMotionPredictionHints | PacketAnimateEntity | PacketCameraShake | PacketPlayerFog | PacketCorrectPlayerMovePrediction | PacketItemRegistry | PacketFilterTextPacket | PacketPrimitiveShapes | PacketSyncEntityProperty | PacketSimulationType | PacketNpcDialogue | PacketEduUriResourcePacket | PacketCreatePhoto | PacketUpdateSubchunkBlocks | PacketPhotoInfoRequest | PacketSubchunk | PacketSubchunkRequest | PacketClientStartItemCooldown | PacketScriptMessage | PacketCodeBuilderSource | PacketTickingAreasLoadStatus | PacketDimensionData | PacketAgentAction | PacketChangeMobProperty | PacketLessonProgress | PacketRequestAbility | PacketRequestPermissions | PacketToastRequest | PacketUpdateAbilities | PacketUpdateAdventureSettings | PacketDeathInfo | PacketEditorNetwork | PacketFeatureRegistry | PacketServerStats | PacketRequestNetworkSettings | PacketGameTestRequest | PacketGameTestResults | PacketUpdateClientInputLocks | PacketClientCheatAbility | PacketCameraPresets | PacketUnlockedRecipes | PacketCameraInstruction | PacketCompressedBiomeDefinitions | PacketTrimData | PacketOpenSign | PacketAgentAnimation | PacketRefreshEntitlements | PacketToggleCrafterSlotRequest | PacketSetPlayerInventoryOptions | PacketSetHud | PacketAwardAchievement | PacketServerPostMove | PacketClientboundCloseForm | PacketServerboundLoadingScreen | PacketJigsawStructureData | PacketCurrentStructureFeature | PacketServerboundDiagnostics | PacketCameraAimAssist | PacketContainerRegistryCleanup | PacketMovementEffect | PacketSetMovementAuthority | PacketCameraAimAssistPresets | PacketClientCameraAimAssist | PacketClientMovementPredictionSync | PacketUpdateClientOptions | PacketPlayerVideoCapture | PacketPlayerUpdateEntityOverrides | PacketPlayerLocation | PacketClientboundControlsScheme | PacketServerScriptDebugDrawer | PacketServerboundPackSettingChange | PacketClientboundDataStore | PacketGraphicsOverrideParameter | PacketServerboundDataStore | PacketClientboundDataDrivenUiShowScreen | PacketClientboundDataDrivenUiCloseScreen | PacketClientboundDataDrivenUiReload | PacketClientboundTextureShift | PacketVoxelShapes | PacketCameraSpline | PacketCameraAimAssistActorPriority | PacketResourcePacksReadyForValidation | PacketLocatorBar | PacketPartyChanged | PacketServerboundDataDrivenScreenClosed | PacketSyncWorldClocks | PacketClientboundAttributeLayerSync | PacketServerStoreInfo | PacketServerPresenceInfo | PacketClientboundUpdateSoundData | PacketSendPartyDestinationCookie | PacketPartyDestinationCookieResponse | PacketSetPlayerFurnaceOptions | PacketRecordStarted | PacketClientboundMatchmakingState | PacketServerboundStonecutterSetRecipe | PacketClientboundStonecutterSetRecipe | PacketServerboundMatchmakingCancel | PacketSetPassengerOfBlock | PacketServerboundCursorItemDrag | PacketClientboundPlayAudioContent | PacketServerboundRegisterAudioContent | PacketChat | PacketServerboundRequestOnlineMusicPlayback | PacketClientboundOnlineMusicPlaybackResponse | PacketPlayerToggleArmorVisibilityRequest | PacketClientboundMusicPlaybackFailure | PacketVirtualContainerOpen | PacketVirtualContainerClose;
};
export type LoginTokens = {
  identity: LittleString;
  client: LittleString;
};
export type UpdateBlockFlags = {
  neighbors: boolean;
  network: boolean;
  no_graphic: boolean;
  unused: boolean;
  priority: boolean;
};
export type AdventureFlags = {
  world_immutable: boolean;
  no_pvp: boolean;
  auto_jump: boolean;
  allow_flight: boolean;
  no_clip: boolean;
  world_builder: boolean;
  flying: boolean;
  muted: boolean;
};
export type ActionPermissions = {
  mine: boolean;
  doors_and_switches: boolean;
  open_containers: boolean;
  attack_players: boolean;
  attack_mobs: boolean;
  operator: boolean;
  teleport: boolean;
  build: boolean;
  default: boolean;
};
export type CommandFlags = {
  unused: number;
  collapse_enum: number;
  has_semantic_constraint: number;
  as_chained_command: number;
  unknown2: number;
};
export type InputData = "ascend" | "descend" | "north_jump" | "jump_down" | "sprint_down" | "change_height" | "jumping" | "auto_jumping_in_water" | "sneaking" | "sneak_down" | "up" | "down" | "left" | "right" | "up_left" | "up_right" | "want_up" | "want_down" | "want_down_slow" | "want_up_slow" | "sprinting" | "ascend_block" | "descend_block" | "sneak_toggle_down" | "persist_sneak" | "start_sprinting" | "stop_sprinting" | "start_sneaking" | "stop_sneaking" | "start_swimming" | "stop_swimming" | "start_jumping" | "start_gliding" | "stop_gliding" | "item_interact" | "block_action" | "item_stack_request" | "handled_teleport" | "emoting" | "missed_swing" | "start_crawling" | "stop_crawling" | "start_flying" | "stop_flying" | "received_server_data" | "client_predicted_vehicle" | "paddling_left" | "paddling_right" | "block_breaking_delay_enabled" | "horizontal_collision" | "vertical_collision" | "down_left" | "down_right" | "start_using_item" | "camera_relative_movement_enabled" | "rot_controlled_by_move_direction" | "start_spin_attack" | "stop_spin_attack" | "hotbar_only_touch" | "jump_released_raw" | "jump_pressed_raw" | "jump_current_raw" | "sneak_released_raw" | "sneak_pressed_raw" | "sneak_current_raw" | "swap_offhand";
export type ArmorDamageEntry = {
  armor_slot: "helmet" | "chestplate" | "leggings" | "boots" | "body";
  damage: number;
};
export type HeightMapDataType = "no_data" | "has_data" | "too_high" | "too_low" | "all_copied";
export type SubChunkEntry = ({
  dx: number;
  dy: number;
  dz: number;
  result: "undefined" | "success" | "chunk_not_found" | "invalid_dimension" | "player_not_found" | "y_index_out_of_bounds" | "success_all_air";
  payload: ByteArray | undefined;
  heightmap_type: HeightMapDataType;
  heightmap: HeightMap | undefined;
  render_heightmap_type: HeightMapDataType;
  render_heightmap: HeightMap | undefined;
  blob_id: bigint | undefined;
})[];
export type RequestPermissions = {
  build: boolean;
  mine: boolean;
  doors_and_switches: boolean;
  open_containers: boolean;
  attack_players: boolean;
  attack_mobs: boolean;
  operator: boolean;
  teleport: boolean;
};
export type InputLockFlags = {
  move: boolean;
  jump: boolean;
  sneak: boolean;
  mount: boolean;
  dismount: boolean;
  rotation: boolean;
};
export type Element = "PaperDoll" | "Armour" | "ToolTips" | "TouchControls" | "Crosshair" | "HotBar" | "Health" | "ProgressBar" | "Hunger" | "AirBubbles" | "VehicleHealth" | "EffectsBar" | "ItemTextPopup";

import type { PacketName } from "./packet_names"

export interface PacketLogin {
  protocol_version: number;
  tokens: LoginTokens;
}
export interface PacketPlayStatus {
  status: "login_success" | "failed_client" | "failed_spawn" | "player_spawn" | "failed_invalid_tenant" | "failed_vanilla_edu" | "failed_edu_vanilla" | "failed_server_full" | "failed_editor_vanilla_mismatch" | "failed_vanilla_editor_mismatch";
}
export interface PacketServerToClientHandshake {
  token: ProtocolString;
}
export interface PacketClientToServerHandshake {

}
export type PacketDisconnect = {
  reason: DisconnectFailReason;
  hide_disconnect_reason: boolean;
} | {
  reason: DisconnectFailReason;
  hide_disconnect_reason: boolean;
  message: ProtocolString;
  filtered_message: ProtocolString;
};
export interface PacketResourcePacksInfo {
  must_accept: boolean;
  has_addons: boolean;
  has_scripts: boolean;
  disable_vibrant_visuals: boolean;
  world_template: {
  uuid: string;
  version: ProtocolString;
};
  texture_packs: TexturePackInfos;
}
export interface PacketResourcePackStack {
  must_accept: boolean;
  resource_packs: ResourcePackIdVersions;
  game_version: ProtocolString;
  experiments: Experiments;
  experiments_previously_used: boolean;
  editor_pack_types: number;
}
export interface PacketResourcePackClientResponse {
  response_status: "refused" | "send_packs" | "have_all_packs" | "completed";
  response_status_name: ProtocolString;
  resourcepackids: ResourcePackIds;
}
export type PacketText = {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "chat";
  source_name: ProtocolString;
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "whisper";
  source_name: ProtocolString;
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "announcement";
  source_name: ProtocolString;
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "raw";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "tip";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "system";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "json_whisper";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "json";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "json_announcement";
  message: ProtocolString;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "translation";
  message: ProtocolString;
  parameters: ProtocolString[];
  queue: boolean;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "popup";
  message: ProtocolString;
  parameters: ProtocolString[];
  queue: boolean;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
} | {
  needs_translation: boolean;
  category: "message_only" | "authored" | "parameters";
  type: "jukebox_popup";
  message: ProtocolString;
  parameters: ProtocolString[];
  queue: boolean;
  xuid: ProtocolString;
  platform_chat_id: ProtocolString;
  has_filtered_message: boolean;
  filtered_message: ProtocolString;
};
export interface PacketSetTime {
  time: number;
}
export interface PacketStartGame {
  entity_id: bigint;
  runtime_entity_id: bigint;
  player_gamemode: GameMode;
  player_position: Vec3f;
  rotation: Vec2f;
  seed: bigint;
  biome_type: number;
  biome_name: ProtocolString;
  dimension: "overworld" | "nether" | "end";
  generator: number;
  world_gamemode: GameMode;
  hardcore: boolean;
  difficulty: number;
  spawn_position: BlockCoordinates;
  achievements_disabled: boolean;
  editor_world_type: "not_editor" | "project" | "test_level" | "realms_upload";
  created_in_editor: boolean;
  exported_from_editor: boolean;
  editor_level_migration_version: "legacy" | "editor_achievements";
  day_cycle_stop_time: number;
  edu_offer: number;
  edu_features_enabled: boolean;
  edu_product_uuid: ProtocolString;
  rain_level: number;
  lightning_level: number;
  has_confirmed_platform_locked_content: boolean;
  is_multiplayer: boolean;
  broadcast_to_lan: boolean;
  xbox_live_broadcast_mode: number;
  platform_broadcast_mode: number;
  enable_commands: boolean;
  is_texturepacks_required: boolean;
  gamerules: GameRuleI32[];
  experiments: Experiments;
  experiments_previously_used: boolean;
  bonus_chest: boolean;
  map_enabled: boolean;
  permission_level: PermissionLevel;
  server_chunk_tick_range: number;
  has_locked_behavior_pack: boolean;
  has_locked_resource_pack: boolean;
  is_from_locked_world_template: boolean;
  msa_gamertags_only: boolean;
  is_from_world_template: boolean;
  is_world_template_option_locked: boolean;
  only_spawn_v1_villagers: boolean;
  persona_disabled: boolean;
  custom_skins_disabled: boolean;
  emote_chat_muted: boolean;
  game_version: ProtocolString;
  limited_world_width: number;
  limited_world_length: number;
  is_new_nether: boolean;
  edu_resource_uri: EducationSharedResourceURI;
  experimental_gameplay_override: boolean;
  chat_restriction_level: "none" | "dropped" | "disabled";
  disable_player_interactions: boolean;
  server_editor_connection_policy: number;
  allow_anonymous_block_drops_in_editor_worlds: boolean;
  level_id: ProtocolString;
  world_name: ProtocolString;
  premium_world_template_id: ProtocolString;
  is_trial: boolean;
  rewind_history_size: number;
  server_authoritative_block_breaking: boolean;
  current_tick: bigint;
  enchantment_seed: number;
  block_properties: BlockProperties;
  multiplayer_correlation_id: ProtocolString;
  server_authoritative_inventory: boolean;
  engine: ProtocolString;
  property_data: NBT;
  block_pallette_checksum: bigint;
  world_template_id: string;
  client_side_generation: boolean;
  block_network_ids_are_hashes: boolean;
  server_controlled_sound: boolean;
  has_server_join_info: boolean;
  server_join_info: ServerJoinInformation;
  server_identifier: ProtocolString;
  scenario_identifier: ProtocolString;
  world_identifier: ProtocolString;
  owner_identifier: ProtocolString;
}
export interface PacketAddPlayer {
  uuid: string;
  username: ProtocolString;
  runtime_id: bigint;
  platform_chat_id: ProtocolString;
  position: Vec3f;
  velocity: Vec3f;
  pitch: number;
  yaw: number;
  head_yaw: number;
  held_item: ItemV4;
  gamemode: GameMode;
  metadata: MetadataDictionary;
  properties: EntityProperties;
  unique_id: bigint;
  permission_level: PermissionLevel;
  command_permission: CommandPermissionLevel;
  abilities: AbilityLayers[];
  links: Links;
  passenger_of_block: PassengerOfBlockData | undefined;
  device_id: ProtocolString;
  device_os: DeviceOS;
}
export interface PacketAddEntity {
  unique_id: bigint;
  runtime_id: bigint;
  entity_type: ProtocolString;
  position: Vec3f;
  velocity: Vec3f;
  pitch: number;
  yaw: number;
  head_yaw: number;
  body_yaw: number;
  attributes: EntityAttributes;
  metadata: MetadataDictionary;
  properties: EntityProperties;
  links: Links;
  passenger_of_block: PassengerOfBlockData | undefined;
}
export interface PacketRemoveEntity {
  entity_id_self: bigint;
}
export interface PacketAddItemEntity {
  entity_id_self: bigint;
  runtime_entity_id: bigint;
  item: ItemV4;
  position: Vec3f;
  velocity: Vec3f;
  metadata: MetadataDictionary;
  is_from_fishing: boolean;
}
export interface PacketTakeItemEntity {
  runtime_entity_id: bigint;
  target: number;
}
export interface PacketMoveEntity {
  runtime_entity_id: bigint;
  flags: number;
  position: Vec3f;
  rotation: Rotation;
}
export interface PacketMovePlayer {
  runtime_id: number;
  position: Vec3f;
  pitch: number;
  yaw: number;
  head_yaw: number;
  mode: "normal" | "reset" | "teleport" | "rotation";
  on_ground: boolean;
  ridden_runtime_id: number;
  teleport: ({
  cause: "unknown" | "projectile" | "chorus_fruit" | "command" | "behavior";
  source_entity_type: LegacyEntityType;
}) | undefined;
  tick: bigint;
}
export interface PacketRiderJump {
  jump_strength: number;
}
export interface PacketUpdateBlock {
  position: BlockCoordinates;
  block_runtime_id: number;
  flags: UpdateBlockFlags;
  layer: number;
}
export interface PacketAddPainting {
  entity_id_self: bigint;
  runtime_entity_id: bigint;
  coordinates: Vec3f;
  direction: number;
  title: ProtocolString;
}
export interface PacketTickSync {
  request_time: bigint;
  response_time: bigint;
}
export interface PacketLevelSoundEventOld {
  sound_id: number;
  position: Vec3f;
  block_id: number;
  entity_type: number;
  is_baby_mob: boolean;
  is_global: boolean;
}
export interface PacketLevelEvent {
  event: "sound_click" | "sound_click_fail" | "sound_shoot" | "sound_door" | "sound_fizz" | "sound_ignite" | "sound_ghast" | "sound_ghast_shoot" | "sound_blaze_shoot" | "sound_door_bump" | "sound_door_crash" | "sound_enderman_teleport" | "sound_anvil_break" | "sound_anvil_use" | "sound_anvil_fall" | "sound_pop" | "sound_portal" | "sound_itemframe_add_item" | "sound_itemframe_remove" | "sound_itemframe_place" | "sound_itemframe_remove_item" | "sound_itemframe_rotate_item" | "sound_camera" | "sound_orb" | "sound_totem" | "sound_armor_stand_break" | "sound_armor_stand_hit" | "sound_armor_stand_fall" | "sound_armor_stand_place" | "pointed_dripstone_land" | "dye_used" | "ink_sack_used" | "particle_shoot" | "particle_destroy" | "particle_splash" | "particle_eye_despawn" | "particle_spawn" | "particle_crop_growth" | "particle_guardian_curse" | "particle_death_smoke" | "particle_block_force_field" | "particle_projectile_hit" | "particle_dragon_egg_teleport" | "particle_crop_eaten" | "particle_critical" | "particle_enderman_teleport" | "particle_punch_block" | "particle_bubble" | "particle_evaporate" | "particle_destroy_armor_stand" | "particle_breaking_egg" | "particle_destroy_egg" | "particle_evaporate_water" | "particle_destroy_block_no_sound" | "particle_knockback_roar" | "particle_teleport_trail" | "particle_point_cloud" | "particle_explosion" | "particle_block_explosion" | "particle_vibration_signal" | "particle_dripstone_drip" | "particle_fizz_effect" | "particle_wax_on" | "particle_wax_off" | "particle_scrape" | "particle_electric_spark" | "particle_turtle_egg" | "particle_sculk_shriek" | "sculk_catalyst_bloom" | "sculk_charge" | "sculk_charge_pop" | "sonic_explosion" | "dust_plume" | "start_rain" | "start_thunder" | "stop_rain" | "stop_thunder" | "pause_game" | "pause_game_no_screen" | "set_game_speed" | "redstone_trigger" | "cauldron_explode" | "cauldron_dye_armor" | "cauldron_clean_armor" | "cauldron_fill_potion" | "cauldron_take_potion" | "cauldron_fill_water" | "cauldron_take_water" | "cauldron_add_dye" | "cauldron_clean_banner" | "block_start_break" | "block_stop_break" | "block_break_speed" | "particle_punch_block_down" | "particle_punch_block_up" | "particle_punch_block_north" | "particle_punch_block_south" | "particle_punch_block_west" | "particle_punch_block_east" | "particle_shoot_white_smoke" | "particle_breeze_wind_explosion" | "particle_trial_spawner_detection" | "particle_trial_spawner_spawning" | "particle_trial_spawner_ejecting" | "particle_wind_explosion" | "particle_wolf_armor_break" | "ominous_item_spawner" | "creaking_crumble" | "pale_oak_leaves" | "eyeblossom_open" | "eyeblossom_close" | "green_flame" | "set_data" | "players_sleeping" | "sleeping_players" | "jump_prevented" | "animation_vault_activate" | "animation_vault_deactivate" | "animation_vault_eject_item" | "animation_spawn_cobweb" | "add_particle_smash_attack_ground_dust" | "add_particle_creaking_heart_trail" | "add_particle_mask" | "add_particle_bubble" | "add_particle_bubble_manual" | "add_particle_critical" | "add_particle_block_force_field" | "add_particle_smoke" | "add_particle_explode" | "add_particle_evaporation" | "add_particle_flame" | "add_particle_candle_flame" | "add_particle_lava" | "add_particle_large_smoke" | "add_particle_redstone" | "add_particle_rising_red_dust" | "add_particle_item_break" | "add_particle_snowball_poof" | "add_particle_huge_explode" | "add_particle_huge_explode_seed" | "add_particle_mob_flame" | "add_particle_heart" | "add_particle_terrain" | "add_particle_town_aura" | "add_particle_portal" | "add_particle_water_splash" | "add_particle_water_splash_manual" | "add_particle_water_wake" | "add_particle_drip_water" | "add_particle_drip_lava" | "add_particle_drip_honey" | "add_particle_stalactite_drip_water" | "add_particle_stalactite_drip_lava" | "add_particle_falling_dust" | "add_particle_mob_spell" | "add_particle_mob_spell_ambient" | "add_particle_mob_spell_instantaneous" | "add_particle_ink" | "add_particle_slime" | "add_particle_rain_splash" | "add_particle_villager_angry" | "add_particle_villager_happy" | "add_particle_enchantment_table" | "add_particle_tracking_emitter" | "add_particle_note" | "add_particle_witch_spell" | "add_particle_carrot" | "add_particle_mob_appearance" | "add_particle_end_rod" | "add_particle_dragons_breath" | "add_particle_spit" | "add_particle_totem" | "add_particle_food" | "add_particle_fireworks_starter" | "add_particle_fireworks_spark" | "add_particle_fireworks_overlay" | "add_particle_balloon_gas" | "add_particle_colored_flame" | "add_particle_sparkler" | "add_particle_conduit" | "add_particle_bubble_column_up" | "add_particle_bubble_column_down" | "add_particle_sneeze" | "add_particle_shulker_bullet" | "add_particle_bleach" | "add_particle_dragon_destroy_block" | "add_particle_mycelium_dust" | "add_particle_falling_red_dust" | "add_particle_campfire_smoke" | "add_particle_tall_campfire_smoke" | "add_particle_dragon_breath_fire" | "add_particle_dragon_breath_trail" | "add_particle_blue_flame" | "add_particle_soul" | "add_particle_obsidian_tear" | "add_particle_portal_reverse" | "add_particle_snowflake" | "add_particle_vibration_signal" | "add_particle_sculk_sensor_redstone" | "add_particle_spore_blossom_shower" | "add_particle_spore_blossom_ambient" | "add_particle_wax" | "add_particle_electric_spark" | "add_particle_ice_ball_break";
  position: Vec3f;
  data: number;
}
export interface PacketBlockEvent {
  position: BlockCoordinates;
  type: "sound" | "change_state";
  data: number;
}
export interface PacketEntityEvent {
  runtime_entity_id: bigint;
  event_id: "jump" | "hurt_animation" | "death_animation" | "arm_swing" | "stop_attack" | "tame_fail" | "tame_success" | "shake_wet" | "use_item" | "eat_grass_animation" | "fish_hook_bubble" | "fish_hook_position" | "fish_hook_hook" | "fish_hook_tease" | "squid_ink_cloud" | "zombie_villager_cure" | "respawn" | "iron_golem_offer_flower" | "iron_golem_withdraw_flower" | "love_particles" | "villager_angry" | "villager_happy" | "witch_spell_particles" | "firework_particles" | "in_love_particles" | "silverfish_spawn_animation" | "guardian_attack" | "witch_drink_potion" | "witch_throw_potion" | "minecart_tnt_prime_fuse" | "creeper_prime_fuse" | "air_supply_expired" | "player_add_xp_levels" | "elder_guardian_curse" | "agent_arm_swing" | "ender_dragon_death" | "dust_particles" | "arrow_shake" | "eating_item" | "baby_animal_feed" | "death_smoke_cloud" | "complete_trade" | "remove_leash" | "caravan" | "consume_totem" | "player_check_treasure_hunter_achievement" | "entity_spawn" | "dragon_puke" | "item_entity_merge" | "start_swim" | "balloon_pop" | "treasure_hunt" | "agent_summon" | "charged_item" | "fall" | "grow_up" | "vibration_detected" | "drink_milk" | "wetness_stop" | "kinetic_damage_dealt" | "hurt_without_receiving_damage";
  data: number;
  fire_at_position: Vec3f | undefined;
}
export interface PacketMobEffect {
  runtime_entity_id: bigint;
  event_id: "add" | "update" | "remove";
  effect_id: number;
  amplifier: number;
  particles: boolean;
  duration: number;
  tick: bigint;
  ambient: boolean;
}
export interface PacketUpdateAttributes {
  runtime_entity_id: bigint;
  attributes: PlayerAttributes;
  tick: bigint;
}
export interface PacketInventoryTransaction {
  transaction: Transaction;
}
export interface PacketMobEquipment {
  runtime_entity_id: bigint;
  item: ItemV4;
  slot: number;
  selected_slot: number;
  window_id: WindowID;
}
export interface PacketMobArmorEquipment {
  runtime_entity_id: bigint;
  helmet: ItemV4;
  chestplate: ItemV4;
  leggings: ItemV4;
  boots: ItemV4;
  body: ItemV4;
}
export interface PacketInteract {
  action_id: "leave_vehicle" | "mouse_over_entity" | "npc_open" | "open_inventory";
  target_entity_id: bigint;
  has_position: boolean;
  position: Vec3f;
}
export interface PacketBlockPickRequest {
  x: number;
  y: number;
  z: number;
  add_user_data: boolean;
  selected_slot: number;
}
export interface PacketEntityPickRequest {
  runtime_entity_id: bigint;
  selected_slot: number;
  with_data: boolean;
}
export interface PacketPlayerAction {
  runtime_entity_id: bigint;
  action: Action;
  position: BlockCoordinates;
  result_position: BlockCoordinates;
  face: number;
}
export interface PacketHurtArmor {
  cause: number;
  damage: number;
  armor_slots: bigint;
}
export interface PacketSetEntityData {
  runtime_entity_id: bigint;
  metadata: MetadataDictionary;
  properties: EntityProperties;
  tick: bigint;
}
export interface PacketSetEntityMotion {
  runtime_entity_id: bigint;
  velocity: Vec3f;
  tick: bigint;
}
export interface PacketSetEntityLink {
  link: Link;
}
export interface PacketSetHealth {
  health: number;
}
export interface PacketSetSpawnPosition {
  spawn_type: "player" | "world";
  player_position: BlockCoordinates;
  dimension: number;
  world_position: BlockCoordinates;
}
export interface PacketAnimate {
  action_id: "none" | "swing_arm" | "unknown" | "wake_up" | "critical_hit" | "magic_critical_hit";
  runtime_entity_id: bigint;
  data: number;
  has_swing_source: boolean;
  swing_source: ProtocolString;
  hand: "main_hand" | "off_hand";
}
export interface PacketRespawn {
  position: Vec3f;
  state: number;
  runtime_entity_id: bigint;
}
export interface PacketContainerOpen {
  window_id: WindowID;
  window_type: WindowType;
  coordinates: BlockCoordinates;
  runtime_entity_id: bigint;
}
export interface PacketContainerClose {
  window_id: WindowID;
  window_type: WindowType;
  server: boolean;
}
export interface PacketPlayerHotbar {
  selected_slot: number;
  window_id: WindowID;
  select_slot: boolean;
}
export interface PacketInventoryContent {
  window_id: WindowIDVarint;
  input: ItemV4s;
  container: FullContainerName;
  storage_item: ItemV4;
}
export interface PacketInventorySlot {
  window_id: WindowIDVarint;
  slot: number;
  container: FullContainerName | undefined;
  storage_item: ItemV4 | undefined;
  item: ItemV4;
}
export interface PacketContainerSetData {
  window_id: WindowID;
  property: number;
  value: number;
}
export interface PacketCraftingData {
  shaped_recipes: ShapedRecipe[];
  shapeless_recipes: ShapelessRecipe[];
  multi_recipes: MultiRecipe[];
  shulker_box_recipes: ShapelessRecipe[];
  shapeless_chemistry_recipes: ShapelessRecipe[];
  shaped_chemistry_recipes: ShapedRecipe[];
  smithing_transform_recipes: SmithingTransformRecipe[];
  smithing_trim_recipes: SmithingTrimRecipe[];
  potion_type_recipes: PotionTypeRecipes;
  potion_container_recipes: PotionContainerChangeRecipes;
  material_reducers: MaterialReducer[];
  clear_recipes: boolean;
}
export interface PacketCraftingEvent {
  window_id: WindowID;
  recipe_type: "inventory" | "crafting" | "workbench";
  recipe_id: string;
  input: ItemV4[];
  result: ItemV4[];
}
export interface PacketGuiDataPickItem {
  item_name: ProtocolString;
  item_effects: ProtocolString;
  hotbar_slot: number;
}
export interface PacketAdventureSettings {
  flags: AdventureFlags;
  command_permission: CommandPermissionLevelVarint;
  action_permissions: ActionPermissions;
  permission_level: PermissionLevel;
  custom_stored_permissions: number;
  user_id: bigint;
}
export interface PacketBlockEntityData {
  position: BlockCoordinates;
  nbt: NBT;
}
export interface PacketPlayerInput {
  motion_x: number;
  motion_z: number;
  jumping: boolean;
  sneaking: boolean;
}
export interface PacketLevelChunk {
  x: number;
  z: number;
  dimension: number;
  sub_chunk_count: number;
  highest_subchunk_count: number | undefined;
  cache_enabled: boolean;
  blobs: bigint[];
  payload: ByteArray;
  client_biome_update: boolean;
}
export interface PacketSetCommandsEnabled {
  enabled: boolean;
}
export interface PacketSetDifficulty {
  difficulty: number;
}
export interface PacketChangeDimension {
  dimension: number;
  position: Vec3f;
  respawn: boolean;
  loading_screen_id: number | undefined;
}
export interface PacketSetPlayerGameType {
  gamemode: GameMode;
}
export interface PacketPlayerList {
  records: PlayerRecords;
}
export interface PacketSimpleEvent {
  event_type: "uninitialized_subtype" | "enable_commands" | "disable_commands" | "unlock_world_template_settings";
}
export interface PacketEvent {
  runtime_id: bigint;
  event_type: "achievement_awarded" | "entity_interact" | "portal_built" | "portal_used" | "mob_killed" | "cauldron_used" | "player_death" | "boss_killed" | "agent_command" | "agent_created" | "banner_pattern_removed" | "command_executed" | "fish_bucketed" | "mob_born" | "pet_died" | "cauldron_block_used" | "composter_block_used" | "bell_block_used" | "actor_definition" | "raid_update" | "player_movement_anomaly" | "player_movement_corrected" | "honey_harvested" | "target_block_hit" | "piglin_barter" | "waxed_or_unwaxed_copper" | "code_builder_runtime_action" | "code_builder_scoreboard" | "strider_ridden_in_lava_in_overworld" | "sneak_close_to_sculk_sensor" | "careful_restoration" | "item_used";
  use_player_id: number;
  event_data: Uint8Array;
}
export interface PacketSpawnExperienceOrb {
  position: Vec3f;
  count: number;
}
export interface PacketClientboundMapItemData {
  map_id: bigint;
  dimension: number;
  locked: boolean;
  origin: Vec3i;
  included_in: bigint[] | undefined;
  scale: number | undefined;
  tracked_objects: TrackedObject[] | undefined;
  decorations: MapDecoration[] | undefined;
  width: number | undefined;
  height: number | undefined;
  x_offset: number | undefined;
  y_offset: number | undefined;
  pixels: number[] | undefined;
}
export interface PacketMapInfoRequest {
  map_id: bigint;
  client_pixels: {
  rgba: number;
  index: number;
}[];
}
export interface PacketRequestChunkRadius {
  chunk_radius: number;
  max_radius: number;
}
export interface PacketChunkRadiusUpdate {
  chunk_radius: number;
}
export interface PacketGameRulesChanged {
  rules: GameRuleI32[];
}
export interface PacketCamera {
  camera_entity_unique_id: bigint;
  target_player_unique_id: bigint;
}
export interface PacketBossEvent {
  target_entity_id: bigint;
  type: "show_bar" | "register_player" | "hide_bar" | "unregister_player" | "set_bar_progress" | "set_bar_title" | "update_properties" | "texture" | "query";
  title: ProtocolString;
  filtered_title: ProtocolString;
  progress: number;
  color: "pink" | "blue" | "red" | "green" | "yellow" | "purple" | "rebecca_purple" | "white";
  overlay: "progress" | "notched_6" | "notched_10" | "notched_12" | "notched_20";
}
export interface PacketShowCredits {
  runtime_entity_id: bigint;
  status: number;
}
export interface PacketAvailableCommands {
  values_len: number;
  enum_values: ProtocolString[];
  chained_subcommand_values: ProtocolString[];
  suffixes: ProtocolString[];
  enums: {
  name: ProtocolString;
  values: number[];
}[];
  chained_subcommands: {
  name: ProtocolString;
  values: {
  index: number;
  value: number;
}[];
}[];
  command_data: ({
  name: ProtocolString;
  description: ProtocolString;
  flags: number;
  permission_level: ProtocolString;
  alias: number;
  chained_subcommand_offsets: number[];
  overloads: ({
  chaining: boolean;
  parameters: ({
  parameter_name: ProtocolString;
  value_type: "int" | "float" | "value" | "wildcard_int" | "operator" | "command_operator" | "target" | "wildcard_target" | "file_path" | "integer_range" | "equipment_slots" | "string" | "block_position" | "position" | "message" | "raw_text" | "json" | "block_states" | "command";
  enum_type: "valid" | "enum" | "suffixed" | "soft_enum";
  optional: boolean;
  options: CommandFlags;
})[];
})[];
})[];
  dynamic_enums: {
  name: ProtocolString;
  values: ProtocolString[];
}[];
  enum_constraints: ({
  value_index: number;
  enum_index: number;
  constraints: ({
  constraint: "cheats_enabled" | "operator_permissions" | "host_permissions";
})[];
})[];
}
export interface PacketCommandRequest {
  command: ProtocolString;
  origin: CommandOrigin;
  internal: boolean;
  version: ProtocolString;
}
export type PacketCommandBlockUpdate = {
  is_block: boolean;
  position: BlockCoordinates;
  mode: "impulse" | "repeat" | "chain";
  needs_redstone: boolean;
  conditional: boolean;
  command: ProtocolString;
  last_output: ProtocolString;
  name: ProtocolString;
  filtered_name: ProtocolString;
  should_track_output: boolean;
  tick_delay: number;
  execute_on_first_tick: boolean;
  last_output_is_raw_message: boolean;
} | {
  is_block: boolean;
  minecart_entity_runtime_id: bigint;
  command: ProtocolString;
  last_output: ProtocolString;
  name: ProtocolString;
  filtered_name: ProtocolString;
  should_track_output: boolean;
  tick_delay: number;
  execute_on_first_tick: boolean;
  last_output_is_raw_message: boolean;
};
export interface PacketCommandOutput {
  origin: CommandOrigin;
  output_type: ProtocolString;
  success_count: number;
  output: ({
  message_id: ProtocolString;
  success: boolean;
  parameters: ProtocolString[];
  raw_message: ProtocolString | undefined;
})[];
  has_data: boolean;
  data: ProtocolString;
}
export interface PacketUpdateTrade {
  window_id: WindowID;
  window_type: WindowType;
  size: number;
  trade_tier: number;
  villager_unique_id: bigint;
  entity_unique_id: bigint;
  display_name: ProtocolString;
  new_trading_ui: boolean;
  economic_trades: boolean;
  offers: NBT;
}
export interface PacketUpdateEquipment {
  window_id: WindowID;
  window_type: WindowType;
  size: number;
  entity_id: bigint;
  inventory: NBT;
}
export interface PacketResourcePackDataInfo {
  pack_id: ProtocolString;
  max_chunk_size: number;
  chunk_count: number;
  size: bigint;
  hash: ByteArray;
  is_premium: boolean;
  pack_type: "addon" | "cached" | "copy_protected" | "behavior" | "persona_piece" | "resources" | "skins" | "world_template";
}
export interface PacketResourcePackChunkData {
  pack_id: ProtocolString;
  chunk_index: number;
  progress: bigint;
  payload: ByteArray;
}
export interface PacketResourcePackChunkRequest {
  pack_id: ProtocolString;
  chunk_index: number;
}
export interface PacketTransfer {
  server_address: ProtocolString;
  port: number;
  reload_world: boolean;
  gatherings_configuration: GatheringJoinInfo | undefined;
  server_transfer_settings: ({
  title_text: ProtocolString | undefined;
  body_text: ProtocolString | undefined;
  title_visible: boolean | undefined;
  body_visible: boolean | undefined;
  cancel_button_text: ProtocolString | undefined;
  cancel_button_visible: boolean | undefined;
  cancel_button_delay_seconds: number | undefined;
}) | undefined;
}
export interface PacketPlaySound {
  name: ProtocolString;
  coordinates: BlockCoordinates;
  volume: number;
  pitch: number;
  loop_count: number;
  bypass_listener_range_check: boolean;
  handle: bigint | undefined;
  playback_position_seconds: number | undefined;
  start_delay_seconds: number | undefined;
  attach_options: {
  entity_runtime_id: bigint;
} | undefined;
}
export interface PacketStopSound {
  name: ProtocolString;
  stop_all: boolean;
  stop_music_legacy: boolean;
}
export interface PacketSetTitle {
  type: "clear" | "reset" | "set_title" | "set_subtitle" | "action_bar_message" | "set_durations" | "set_title_json" | "set_subtitle_json" | "action_bar_message_json";
  text: ProtocolString;
  fade_in_time: number;
  stay_time: number;
  fade_out_time: number;
  xuid: ProtocolString;
  platform_online_id: ProtocolString;
  filtered_message: ProtocolString;
}
export interface PacketAddBehaviorTree {
  behaviortree: ProtocolString;
}
export interface PacketStructureBlockUpdate {
  position: BlockCoordinates;
  structure_name: ProtocolString;
  filtered_structure_name: ProtocolString;
  data_field: ProtocolString;
  include_players: boolean;
  show_bounding_box: boolean;
  structure_block_type: number;
  settings: StructureBlockSettings;
  redstone_save_mode: number;
  should_trigger: boolean;
  water_logged: boolean;
  keep_structure_void: boolean;
}
export interface PacketShowStoreOffer {
  offer_uuid: string;
  redirect_type: "marketplace" | "dressing_room" | "third_party_server_page";
}
export interface PacketPurchaseReceipt {
  receipts: ProtocolString[];
}
export interface PacketPlayerSkin {
  uuid: string;
  skin: Skin;
  skin_name: ProtocolString;
  old_skin_name: ProtocolString;
}
export interface PacketSubClientLogin {
  tokens: LoginTokens;
}
export interface PacketInitiateWebSocketConnection {
  server: ProtocolString;
}
export interface PacketSetLastHurtBy {
  entity_type: number;
}
export type PacketBookEdit = {
  inventory_slot: number;
  type: "replace_page";
  page_number: number;
  text: ProtocolString;
  photo_name: ProtocolString;
} | {
  inventory_slot: number;
  type: "add_page";
  page_number: number;
  text: ProtocolString;
  photo_name: ProtocolString;
} | {
  inventory_slot: number;
  type: "delete_page";
  page_number: number;
} | {
  inventory_slot: number;
  type: "swap_pages";
  page1: number;
  page2: number;
} | {
  inventory_slot: number;
  type: "sign";
  title: ProtocolString;
  author: ProtocolString;
  xuid: ProtocolString;
};
export interface PacketNpcRequest {
  runtime_entity_id: bigint;
  request_type: "set_actions" | "execute_action" | "execute_closing_commands" | "set_name" | "set_skin" | "set_interaction_text" | "execute_opening_commands";
  command: ProtocolString;
  action_type: "set_actions" | "execute_action" | "execute_closing_commands" | "set_name" | "set_skin" | "set_interact_text" | "execute_opening_commands";
  scene_name: ProtocolString;
}
export interface PacketPhotoTransfer {
  image_name: ProtocolString;
  image_data: ProtocolString;
  book_id: ProtocolString;
  photo_type: number;
  source_type: number;
  owner_entity_unique_id: bigint;
  new_photo_name: ProtocolString;
}
export interface PacketModalFormRequest {
  form_id: number;
  data: ProtocolString;
}
export interface PacketModalFormResponse {
  form_id: number;
  has_response_data: boolean;
  data: ProtocolString;
  has_cancel_reason: boolean;
  cancel_reason: "closed" | "busy";
}
export interface PacketServerSettingsRequest {

}
export interface PacketServerSettingsResponse {
  form_id: number;
  data: ProtocolString;
}
export interface PacketShowProfile {
  xuid: ProtocolString;
}
export interface PacketSetDefaultGameType {
  gamemode: GameMode;
}
export interface PacketRemoveObjective {
  objective_name: ProtocolString;
}
export interface PacketSetDisplayObjective {
  display_slot: ProtocolString;
  objective_name: ProtocolString;
  display_name: ProtocolString;
  criteria_name: ProtocolString;
  sort_order: number;
}
export interface PacketSetScore {
  entries: ({
  entry_type: "remove";
  entry_type_name: ProtocolString;
  scoreboard_id: bigint;
  objective_name: ProtocolString | undefined;
} | {
  entry_type: "fake_player";
  entry_type_name: ProtocolString;
  scoreboard_id: bigint;
  objective_name: ProtocolString;
  score: number;
  custom_name: ProtocolString;
} | {
  entry_type: "remove" | "player" | "entity" | "fake_player";
  entry_type_name: ProtocolString;
  scoreboard_id: bigint;
  objective_name: ProtocolString;
  score: number;
  entity_unique_id: bigint;
})[];
}
export interface PacketLabTable {
  action_type: "combine" | "react" | "reset";
  position: Vec3i;
  reaction_type: number;
}
export interface PacketUpdateBlockSynced {
  position: BlockCoordinates;
  block_runtime_id: number;
  flags: UpdateBlockFlags;
  layer: number;
  entity_unique_id: bigint;
  transition_type: "entity" | "create" | "destroy";
}
export interface PacketMoveEntityDelta {
  runtime_entity_id: bigint;
  x: number | undefined;
  y: number | undefined;
  z: number | undefined;
  rot_x: number | undefined;
  rot_y: number | undefined;
  rot_z: number | undefined;
  on_ground: boolean;
  force_move: boolean;
  force_move_local_entity: boolean;
  force_completion: boolean;
  ticks: bigint;
}
export interface PacketSetScoreboardIdentity {
  action: "register_identity" | "clear_identity";
  entries: ({
  scoreboard_id: bigint;
  entity_unique_id: bigint | undefined;
})[];
}
export interface PacketSetLocalPlayerAsInitialized {
  runtime_entity_id: bigint;
}
export interface PacketUpdateSoftEnum {
  enum_type: ProtocolString;
  options: ProtocolString[];
  action_type: "add" | "remove" | "update";
}
export interface PacketNetworkStackLatency {
  timestamp: bigint;
  needs_response: number;
}
export interface PacketScriptCustomEvent {
  event_name: ProtocolString;
  event_data: ProtocolString;
}
export interface PacketSpawnParticleEffect {
  dimension: number;
  entity_id: bigint;
  position: Vec3f;
  particle_name: ProtocolString;
  molang_variables: ProtocolString | undefined;
}
export interface PacketAvailableEntityIdentifiers {
  nbt: NBT;
}
export interface PacketLevelSoundEventV2 {
  sound_id: number;
  position: Vec3f;
  block_id: number;
  entity_type: ProtocolString;
  is_baby_mob: boolean;
  is_global: boolean;
}
export interface PacketNetworkChunkPublisherUpdate {
  coordinates: BlockCoordinates;
  radius: number;
  saved_chunks: {
  x: number;
  z: number;
}[];
}
export interface PacketBiomeDefinitionList {
  biome_definitions: BiomeDefinition[];
  string_list: ProtocolString[];
}
export interface PacketLevelSoundEvent {
  sound_id: SoundEventIdentifier;
  position: Vec3f;
  extra_data: number;
  entity_type: ProtocolString;
  is_baby_mob: boolean;
  is_global: boolean;
  entity_unique_id: bigint;
  fire_at_position: Vec3f | undefined;
}
export interface PacketLevelEventGeneric {
  event_id: number;
  nbt: NBT;
}
export interface PacketLecternUpdate {
  page: number;
  page_count: number;
  position: Vec3i;
}
export interface PacketVideoStreamConnect {
  server_uri: ProtocolString;
  frame_send_frequency: number;
  action: "none" | "close";
  resolution_x: number;
  resolution_y: number;
}
export interface PacketClientCacheStatus {
  enabled: boolean;
}
export interface PacketOnScreenTextureAnimation {
  animation_type: number;
}
export interface PacketMapCreateLockedCopy {
  original_map_id: bigint;
  new_map_id: bigint;
}
export interface PacketStructureTemplateDataExportRequest {
  name: ProtocolString;
  position: BlockCoordinates;
  settings: StructureBlockSettings;
  request_type: "export_from_save" | "export_from_load" | "query_saved_structure" | "import_from_save";
}
export interface PacketStructureTemplateDataExportResponse {
  name: ProtocolString;
  success: boolean;
  nbt: NBT;
  response_type: "export" | "query" | "import";
}
export interface PacketUpdateBlockProperties {
  nbt: NBT;
}
export interface PacketClientCacheBlobStatus {
  missing: bigint[];
  have: bigint[];
}
export interface PacketClientCacheMissResponse {
  blobs: Blob[];
}
export interface PacketEducationSettings {
  CodeBuilderDefaultURI: ProtocolString;
  CodeBuilderTitle: ProtocolString;
  CanResizeCodeBuilder: boolean;
  disable_legacy_title_bar: boolean;
  post_process_filter: ProtocolString;
  screenshot_border_path: ProtocolString;
  has_agent_capabilities: boolean;
  agent_capabilities: {
  can_modify_blocks: boolean | undefined;
};
  HasOverrideURI: boolean;
  OverrideURI: ProtocolString;
  HasQuiz: boolean;
  has_external_link_settings: boolean;
  external_link_settings: {
  has: boolean;
  url: ProtocolString;
  display_name: ProtocolString;
};
}
export interface PacketEmote {
  entity_id: bigint;
  emote_id: ProtocolString;
  emote_length_ticks: number;
  xuid: ProtocolString;
  platform_id: ProtocolString;
  flags: "server_side" | "mute_chat";
}
export interface PacketMultiplayerSettings {
  action_type: "enable_multiplayer" | "disable_multiplayer" | "refresh_join_code";
}
export interface PacketSettingsCommand {
  command_line: ProtocolString;
  suppress_output: boolean;
}
export interface PacketAnvilDamage {
  position: BlockCoordinates;
}
export interface PacketCompletedUsingItem {
  used_item_id: number;
  use_method: "equip_armor" | "eat" | "attack" | "consume" | "throw" | "shoot" | "place" | "fill_bottle" | "fill_bucket" | "pour_bucket" | "use_tool" | "interact" | "retrieved" | "dyed" | "traded" | "brushing_completed" | "opened_vault";
}
export interface PacketNetworkSettings {
  compression_threshold: number;
  compression_algorithm: "deflate" | "snappy";
  client_throttle: boolean;
  client_throttle_threshold: number;
  client_throttle_scalar: number;
  sctp_recovery_profile: "default" | "fast" | "balanced";
}
export interface PacketPlayerAuthInput {
  pitch: number;
  yaw: number;
  position: Vec3f;
  move_vector: Vec2f;
  head_yaw: number;
  input_data: InputData[];
  input_mode: "unknown" | "mouse" | "touch" | "game_pad" | "game_pad_and_mouse";
  play_mode: "normal" | "teaser" | "screen" | "viewer" | "reality" | "placement" | "living_room" | "exit_level" | "exit_level_living_room" | "num_modes";
  interaction_model: "touch" | "crosshair" | "classic";
  interact_rotation: Vec2f;
  tick: bigint;
  delta: Vec3f;
  transaction: {
  legacy: TransactionLegacy;
  actions: TransactionActions;
  data: TransactionUseItem;
} | undefined;
  item_stack_request: ItemStackRequest | undefined;
  block_action: {
  action: Action;
  position: Vec3i;
  face: number;
}[] | undefined;
  vehicle_rotation: Vec2f | undefined;
  predicted_vehicle: bigint | undefined;
  analogue_move_vector: Vec2f;
  camera_orientation: Vec3f;
  raw_move_vector: Vec2f;
}
export interface PacketCreativeContent {
  groups: ({
  category: "all" | "construction" | "nature" | "equipment" | "items" | "item_command_only";
  name: ProtocolString;
  icon_item: ItemLegacy;
})[];
  items: {
  entry_id: number;
  item: ItemLegacy;
  group_index: number;
}[];
}
export interface PacketPlayerEnchantOptions {
  options: EnchantOption[];
}
export interface PacketItemStackRequest {
  requests: ItemStackRequest[];
}
export interface PacketItemStackResponse {
  responses: ItemStackResponses;
}
export interface PacketPlayerArmorDamage {
  entries: ArmorDamageEntry[];
}
export interface PacketCodeBuilder {
  url: ProtocolString;
  should_open_code_builder: boolean;
}
export interface PacketUpdatePlayerGameType {
  gamemode: GameMode;
  player_unique_id: bigint;
  tick: bigint;
}
export interface PacketEmoteList {
  player_id: bigint;
  emote_pieces: string[];
}
export interface PacketPositionTrackingDbRequest {
  action: "query";
  tracking_id: number;
}
export interface PacketPositionTrackingDbBroadcast {
  broadcast_action: "update" | "destory" | "not_found";
  tracking_id: number;
  nbt: NBT;
}
export interface PacketDebugInfo {
  player_unique_id: bigint;
  data: ByteArray;
}
export interface PacketPacketViolationWarning {
  violation_type: "malformed";
  severity: "warning" | "final_warning" | "terminating";
  packet_id: number;
  reason: ProtocolString;
}
export interface PacketMotionPredictionHints {
  entity_runtime_id: bigint;
  velocity: Vec3f;
  on_ground: boolean;
}
export interface PacketAnimateEntity {
  animation: ProtocolString;
  next_state: ProtocolString;
  stop_condition: ProtocolString;
  stop_condition_version: number;
  controller: ProtocolString;
  blend_out_time: number;
  runtime_entity_ids: bigint[];
}
export interface PacketCameraShake {
  intensity: number;
  duration: number;
  type: number;
  action: "add" | "stop";
}
export interface PacketPlayerFog {
  stack: ProtocolString[];
}
export interface PacketCorrectPlayerMovePrediction {
  prediction_type: "player" | "vehicle";
  position: Vec3f;
  delta: Vec3f;
  rotation: Vec2f;
  angular_velocity: number | undefined;
  on_ground: boolean;
  tick: bigint;
}
export interface PacketItemRegistry {
  itemstates: Itemstates;
}
export interface PacketFilterTextPacket {
  text: ProtocolString;
  from_server: boolean;
}
export interface PacketPrimitiveShapes {
  shapes: PrimitiveShape[];
}
export interface PacketSyncEntityProperty {
  nbt: NBT;
}
export interface PacketSimulationType {
  type: "game" | "editor" | "test" | "invalid";
}
export interface PacketNpcDialogue {
  entity_id: bigint;
  action_type: "open" | "close";
  dialogue: ProtocolString;
  screen_name: ProtocolString;
  npc_name: ProtocolString;
  action_json: ProtocolString;
}
export interface PacketEduUriResourcePacket {
  resource: EducationSharedResourceURI;
}
export interface PacketCreatePhoto {
  entity_unique_id: bigint;
  photo_name: ProtocolString;
  item_name: ProtocolString;
}
export interface PacketUpdateSubchunkBlocks {
  x: number;
  y: number;
  z: number;
  blocks: BlockUpdate[];
  extra: BlockUpdate[];
}
export interface PacketPhotoInfoRequest {
  photo_id: bigint;
}
export interface PacketSubchunk {
  cache_enabled: boolean;
  dimension: number;
  origin: Vec3li;
  entries: SubChunkEntry;
}
export interface PacketSubchunkRequest {
  dimension: number;
  requests: Vec3i8[];
  origin: Vec3li;
}
export interface PacketClientStartItemCooldown {
  category: ProtocolString;
  duration: number;
}
export interface PacketScriptMessage {
  message_id: ProtocolString;
  data: ProtocolString;
}
export interface PacketCodeBuilderSource {
  operation: "none" | "get" | "set" | "reset";
  category: "none" | "code_status" | "instantiation";
  code_status: "none" | "not_started" | "in_progress" | "paused" | "error" | "succeeded";
}
export interface PacketTickingAreasLoadStatus {
  preload: boolean;
}
export interface PacketDimensionData {
  definitions: ({
  id: ProtocolString;
  min_y: number;
  height_range: number;
  generator: "legacy" | "overworld" | "flat" | "nether" | "end" | "void";
  dimension_type: number;
  pack_id: string;
  default_biome: ProtocolString;
  cloud_height: number;
  render_clouds: boolean;
})[];
}
export interface PacketAgentAction {
  request_id: ProtocolString;
  action_type: "none" | "attack" | "collect" | "destroy" | "detect_redstone" | "detect_obstacle" | "drop" | "drop_all" | "inspect" | "inspect_data" | "inspect_item_count" | "inspect_item_detail" | "inspect_item_space" | "interact" | "move" | "place_block" | "till" | "transfer_item_to" | "turn";
  body: ProtocolString;
}
export interface PacketChangeMobProperty {
  entity_unique_id: bigint;
  property: ProtocolString;
  bool_value: boolean;
  string_value: ProtocolString;
  int_value: number;
  float_value: number;
}
export interface PacketLessonProgress {
  action: number;
  score: number;
  identifier: ProtocolString;
}
export interface PacketRequestAbility {
  ability: "build" | "mine" | "doors_and_switches" | "open_containers" | "attack_players" | "attack_mobs" | "operator_commands" | "teleport" | "invulnerable" | "flying" | "may_fly" | "instant_build" | "lightning" | "fly_speed" | "walk_speed" | "muted" | "world_builder" | "no_clip" | "ability_count";
  value_type: "bool" | "float";
  bool_value: boolean;
  float_val: number;
}
export interface PacketRequestPermissions {
  entity_unique_id: bigint;
  permission_level: PermissionLevel;
  requested_permissions: RequestPermissions;
}
export interface PacketToastRequest {
  title: ProtocolString;
  message: ProtocolString;
}
export interface PacketUpdateAbilities {
  entity_unique_id: bigint;
  permission_level: PermissionLevel;
  command_permission: CommandPermissionLevel;
  abilities: AbilityLayers[];
}
export interface PacketUpdateAdventureSettings {
  no_pvm: boolean;
  no_mvp: boolean;
  immutable_world: boolean;
  show_name_tags: boolean;
  auto_jump: boolean;
}
export interface PacketDeathInfo {
  cause: ProtocolString;
  messages: ProtocolString[];
}
export interface PacketEditorNetwork {
  route_to_manager: boolean;
  payload: NBT;
}
export interface PacketFeatureRegistry {
  features: {
  name: ProtocolString;
  options: ProtocolString;
}[];
}
export interface PacketServerStats {
  server_time: number;
  network_time: number;
}
export interface PacketRequestNetworkSettings {
  client_protocol: number;
}
export interface PacketGameTestRequest {
  max_tests_per_batch: number;
  repetitions: number;
  rotation: "0deg" | "90deg" | "180deg" | "270deg" | "360deg";
  stop_on_error: boolean;
  position: BlockCoordinates;
  tests_per_row: number;
  name: ProtocolString;
}
export interface PacketGameTestResults {
  succeeded: boolean;
  error: ProtocolString;
  name: ProtocolString;
}
export interface PacketUpdateClientInputLocks {
  locks: InputLockFlags;
}
export interface PacketClientCheatAbility {
  entity_unique_id: bigint;
  permission_level: PermissionLevel;
  command_permission: CommandPermissionLevel;
  abilities: AbilityLayers[];
}
export interface PacketCameraPresets {
  presets: CameraPresets[];
}
export interface PacketUnlockedRecipes {
  unlock_type: "empty" | "initially_unlocked" | "newly_unlocked" | "remove_unlocked" | "remove_all_unlocked";
  recipes: ProtocolString[];
}
export interface PacketCameraInstruction {
  instruction_set: ({
  runtime_id: number;
  ease_data: {
  type: EaseType;
  duration: number;
} | undefined;
  position: Vec3f | undefined;
  rotation: Vec2f | undefined;
  facing: Vec3f | undefined;
  offset: Vec2f | undefined;
  entity_offset: Vec3f | undefined;
  default: boolean | undefined;
  remove_ignore_starting_values: boolean;
}) | undefined;
  clear: boolean | undefined;
  fade: {
  fade_in_duration: number;
  wait_duration: number;
  fade_out_duration: number;
  color_rgb: Vec3f;
} | undefined;
  target: ({
  offset: Vec3f | undefined;
  entity_unique_id: bigint;
}) | undefined;
  remove_target: boolean | undefined;
  fov: {
  field_of_view: number;
  ease_time: number;
  ease_type: EaseType;
  clear: boolean;
} | undefined;
  spline: CameraSplineInstruction | undefined;
  attach_to_entity: bigint | undefined;
  detach_from_entity: boolean | undefined;
}
export interface PacketCompressedBiomeDefinitions {
  raw_payload: ByteArray;
}
export interface PacketTrimData {
  patterns: {
  item_name: ProtocolString;
  pattern: ProtocolString;
}[];
  materials: {
  material: ProtocolString;
  color: ProtocolString;
  item_name: ProtocolString;
}[];
}
export interface PacketOpenSign {
  position: BlockCoordinates;
  is_front: boolean;
}
export interface PacketAgentAnimation {
  animation: "arm_swing" | "shrug";
  entity_runtime_id: bigint;
}
export interface PacketRefreshEntitlements {

}
export interface PacketToggleCrafterSlotRequest {
  position: Vec3li;
  slot: number;
  disabled: boolean;
}
export interface PacketSetPlayerInventoryOptions {
  left_tab: "none" | "construction" | "equipment" | "items" | "nature" | "search" | "survival";
  right_tab: "none" | "fullscreen" | "crafting" | "armor";
  filtering: boolean;
  layout: "none" | "inventory_only" | "default" | "recipe_book_only";
  crafting_layout: "none" | "inventory_only" | "default" | "recipe_book_only";
}
export interface PacketSetHud {
  elements: Element[];
  visibility: "hide" | "reset";
}
export interface PacketAwardAchievement {
  achievement_id: number;
}
export interface PacketServerPostMove {
  position: Vec3f;
}
export interface PacketClientboundCloseForm {

}
export interface PacketServerboundLoadingScreen {
  type: number;
  loading_screen_id: number | undefined;
}
export interface PacketJigsawStructureData {
  structure_data: NBT;
}
export interface PacketCurrentStructureFeature {
  current_feature: ProtocolString;
}
export interface PacketServerboundDiagnostics {
  average_frames_per_second: number;
  average_server_sim_tick_time: number;
  average_client_sim_tick_time: number;
  average_begin_frame_time: number;
  average_input_time: number;
  average_render_time: number;
  average_end_frame_time: number;
  average_remainder_time_percent: number;
  average_unaccounted_time_percent: number;
  memory_category_values: MemoryCategoryCounter[];
  entity_diagnostics: EntityDiagnosticTimingInfo[];
  system_diagnostics: SystemDiagnosticTimingInfo[];
  system_categories: SystemCategory[] | undefined;
  whisker_scopes: WhiskerScopeDataSummary[];
}
export interface PacketCameraAimAssist {
  preset_id: ProtocolString;
  view_angle: Vec2f;
  distance: number;
  target_mode: "angle" | "distance";
  action: "set" | "clear";
  show_debug_render: boolean;
}
export interface PacketContainerRegistryCleanup {
  removed_containers: FullContainerName[];
}
export interface PacketMovementEffect {
  runtime_id: bigint;
  effect_type: MovementEffectType;
  effect_duration: number;
  tick: bigint;
}
export interface PacketSetMovementAuthority {
  movement_authority: "client" | "server" | "server_with_rewind";
}
export interface PacketCameraAimAssistPresets {
  categories: ({
  name: ProtocolString;
  entity_priorities: {
  id: ProtocolString;
  priority: number;
}[];
  block_priorities: {
  id: ProtocolString;
  priority: number;
}[];
  block_tags: number[];
  entity_type_families: {
  id: ProtocolString;
  priority: number;
}[];
  entity_default: number | undefined;
  block_default: number | undefined;
})[];
  presets: ({
  id: ProtocolString;
  exclusion_settings: {
  blocks: ProtocolString[];
  entities: ProtocolString[];
  block_tags: ProtocolString[];
  entity_type_families: ProtocolString[];
};
  target_liquids: ProtocolString[];
  item_settings: {
  id: ProtocolString;
  category: ProtocolString;
}[];
  default_item_settings: ProtocolString | undefined;
  hand_settings: ProtocolString | undefined;
})[];
  operation: "set" | "add_to_existing";
}
export interface PacketClientCameraAimAssist {
  preset_id: ProtocolString;
  action: "set_from_camera_preset" | "clear";
  allow_aim_assist: boolean;
}
export interface PacketClientMovementPredictionSync {
  data_flags: bigint;
  bounding_box: {
  scale: number;
  width: number;
  height: number;
};
  movement_speed: number;
  underwater_movement_speed: number;
  lava_movement_speed: number;
  jump_strength: number;
  health: number;
  hunger: number;
  unknown_attribute_1: number;
  unknown_attribute_2: number;
  unknown_attribute_3: number;
  entity_runtime_id: bigint;
  is_flying: boolean;
}
export interface PacketUpdateClientOptions {
  graphics_mode: ("simple" | "fancy" | "advanced" | "ray_traced") | undefined;
  filter_profanity: boolean | undefined;
}
export interface PacketPlayerVideoCapture {
  action: "start";
  frame_rate: number;
  file_prefix: ProtocolString;
}
export interface PacketPlayerUpdateEntityOverrides {
  runtime_id: bigint;
  property_index: number;
  type: "clear_all" | "remove" | "set_int" | "set_float";
  legacy_type: number;
  value: number;
}
export interface PacketPlayerLocation {
  entity_unique_id: bigint;
  type: "coordinates" | "type_hide";
  unused: number;
  position: Vec3f;
}
export interface PacketClientboundControlsScheme {
  scheme: "locked_player_relative_strafe" | "camera_relative" | "camera_relative_strafe" | "player_relative" | "player_relative_strafe";
}
export interface PacketServerScriptDebugDrawer {
  shapes: ({
  network_id: bigint;
  shape_type: ("line" | "box" | "sphere" | "circle" | "text" | "arrow") | undefined;
  location: Vec3f | undefined;
  scale: number | undefined;
  rotation: Vec3f | undefined;
  time_left: number | undefined;
  color: number | undefined;
  text: ProtocolString | undefined;
  box_bound: Vec3f | undefined;
  line_end_location: Vec3f | undefined;
  arrow_head_length: number | undefined;
  arrow_head_radius: number | undefined;
  segment_count: number | undefined;
})[];
}
export interface PacketServerboundPackSettingChange {
  pack_id: string;
  pack_setting: {
  name: ProtocolString;
  type: "float" | "bool" | "string" | "string_list";
  value: number | boolean | ProtocolString | ProtocolString[];
};
}
export interface PacketClientboundDataStore {
  updates: DataStoreChangeEntry[];
}
export interface PacketGraphicsOverrideParameter {
  values: ParameterKeyframeValue[];
  float_value: number | undefined;
  vec3_value: Vec3f | undefined;
  biome_identifier: ProtocolString;
  parameter_type: GraphicsOverrideParameterType;
  reset: boolean;
  player_id: ProtocolString | undefined;
}
export interface PacketServerboundDataStore {
  name: ProtocolString;
  data: DataStorePropertyValue;
  update_count: number;
}
export interface PacketClientboundDataDrivenUiShowScreen {
  screen_id: ProtocolString;
  form_id: number;
  data_instance_id: number | undefined;
}
export interface PacketClientboundDataDrivenUiCloseScreen {
  form_id: number | undefined;
}
export interface PacketClientboundDataDrivenUiReload {

}
export interface PacketClientboundTextureShift {
  action: "invalid" | "initialize" | "start" | "set_enabled" | "sync";
  collection_name: ProtocolString;
  from_step: ProtocolString;
  to_step: ProtocolString;
  all_steps: ProtocolString[];
  current_length_ticks: bigint;
  total_length_ticks: bigint;
  enabled: boolean;
}
export interface PacketVoxelShapes {
  shapes: VoxelShape[];
  name_map: VoxelShapeNameEntry[];
  custom_shape_count: number;
}
export interface PacketCameraSpline {
  splines: CameraSplineDefinition[];
}
export interface PacketCameraAimAssistActorPriority {
  priority_data: CameraAimAssistActorPriorityData[];
}
export interface PacketResourcePacksReadyForValidation {

}
export interface PacketLocatorBar {
  waypoints: LocatorBarWaypoint[];
}
export interface PacketPartyChanged {
  party_info: PartyInfo | undefined;
}
export interface PacketServerboundDataDrivenScreenClosed {
  form_id: number | undefined;
  close_reason: ProtocolString;
}
export type PacketSyncWorldClocks = {
  payload_type: "sync_state";
  sync_states: SyncWorldClockStateData[];
} | {
  payload_type: "initialize_registry";
  clocks: WorldClockData[];
} | {
  payload_type: "add_time_marker";
  add_clock_id: bigint;
  add_time_markers: TimeMarkerData[];
} | {
  payload_type: "remove_time_marker";
  remove_clock_id: bigint;
  remove_time_marker_ids: bigint[];
};
export type PacketClientboundAttributeLayerSync = {
  payload_type: "update_layers";
  layers: AttributeLayerData[];
} | {
  payload_type: "update_settings";
  layer_name: ProtocolString;
  dimension_id: number;
  settings: AttributeLayerSettings;
} | {
  payload_type: "update_environment";
  layer_name: ProtocolString;
  dimension_id: number;
  environment_attributes: EnvironmentAttributeData[];
} | {
  payload_type: "remove_environment";
  layer_name: ProtocolString;
  dimension_id: number;
  remove_attribute_names: ProtocolString[];
};
export interface PacketServerStoreInfo {
  store_info: StoreEntryPointInfo | undefined;
}
export interface PacketServerPresenceInfo {
  presence_info: PresenceInfo | undefined;
}
export type PacketClientboundUpdateSoundData = {
  server_sound_handle: ServerSoundHandle;
  type: "set_volume";
  volume: number;
} | {
  server_sound_handle: ServerSoundHandle;
  type: "set_pitch";
  pitch: number;
} | {
  server_sound_handle: ServerSoundHandle;
  type: "fade";
  duration: number;
  target_volume: number;
} | {
  server_sound_handle: ServerSoundHandle;
  type: "seek_to";
  seconds: number;
};
export interface PacketSendPartyDestinationCookie {
  cookie: ProtocolString;
  intent: ProtocolString;
  destination_name: ProtocolString;
}
export interface PacketPartyDestinationCookieResponse {
  cookie: ProtocolString;
  accepted: boolean;
}
export interface PacketSetPlayerFurnaceOptions {
  furnace_type: "none" | "furnace" | "blast_furnace" | "smoker";
  furnace_options: FurnaceOptions;
}
export interface PacketRecordStarted {
  position: BlockCoordinates;
  handle: bigint;
}
export interface PacketClientboundMatchmakingState {
  state: "idle" | "matchmaking" | "match_found" | "canceled" | "player_left_party" | "player_left_server" | "server_shutdown" | "timed_out" | "requeue_as_party";
  destination_name: ProtocolString;
  options: ({
  triggering_player_name: ProtocolString | undefined;
  triggered_by_local_player: boolean | undefined;
}) | undefined;
}
export interface PacketServerboundStonecutterSetRecipe {
  container_id: number;
  recipe_index: number;
}
export interface PacketClientboundStonecutterSetRecipe {
  player_unique_id: bigint;
  container_id: number;
  recipe_index: number;
}
export interface PacketServerboundMatchmakingCancel {

}
export interface PacketSetPassengerOfBlock {
  entity_unique_id: bigint;
  data: PassengerOfBlockData | undefined;
}
export interface PacketServerboundCursorItemDrag {
  state: "start" | "stop";
}
export interface PacketClientboundPlayAudioContent {
  shared_metadata: ProtocolString;
  playback_content: ProtocolString;
  playback_type: ProtocolString;
  name: ProtocolString;
  coordinates: BlockCoordinates;
  volume: number;
  pitch: number;
  loop_count: number;
  bypass_listener_range_check: boolean;
  handle: bigint | undefined;
  playback_position_seconds: number | undefined;
  start_delay_seconds: number | undefined;
  attach_options: {
  entity_runtime_id: bigint;
} | undefined;
}
export interface PacketServerboundRegisterAudioContent {
  registrations: {
  audio_content_id: ProtocolString;
  shared_metadata: ProtocolString;
  server_content: ProtocolString;
  playback_content: ProtocolString;
}[];
}
export interface PacketChat {
  signed_chat: {
  key_id: ProtocolString;
  sender_id: ProtocolString;
  message_id: ProtocolString;
  scan_text: ProtocolString;
  redacted_text: ProtocolString;
  author_name: ProtocolString;
  signature: ProtocolString;
};
  room_id: ProtocolString | undefined;
  formatting: ({
  name_prefix: ProtocolString | undefined;
  name_postfix: ProtocolString | undefined;
  message_prefix: ProtocolString | undefined;
  message_postfix: ProtocolString | undefined;
}) | undefined;
}
export interface PacketServerboundRequestOnlineMusicPlayback {
  request_id: number;
  sound_event_name: ProtocolString;
}
export interface PacketClientboundOnlineMusicPlaybackResponse {
  request_id: number;
  state: ProtocolString;
  shared_metadata: ProtocolString;
  playback_content: ProtocolString;
}
export interface PacketPlayerToggleArmorVisibilityRequest {
  hide_armor: boolean;
}
export interface PacketClientboundMusicPlaybackFailure {
  failures: {
  state: ProtocolString;
  description: ProtocolString;
}[];
}
export interface PacketVirtualContainerOpen {
  container_id: number;
  session_id: bigint;
  title: ProtocolString;
  slots: ItemV4s;
}
export interface PacketVirtualContainerClose {
  session_id: bigint;
  kind: "request" | "closed" | "confirmed";
  cause: "unknown" | "user_closed" | "server_requested" | "user_busy" | "client_not_ready" | "invalid_contents" | "ui_creation_failed" | "ui_cancelled";
}

export interface ServerBoundPacketParams {
  "login": PacketLogin;
  "play_status": PacketPlayStatus;
  "server_to_client_handshake": PacketServerToClientHandshake;
  "client_to_server_handshake": PacketClientToServerHandshake;
  "disconnect": PacketDisconnect;
  "resource_packs_info": PacketResourcePacksInfo;
  "resource_pack_stack": PacketResourcePackStack;
  "resource_pack_client_response": PacketResourcePackClientResponse;
  "text": PacketText;
  "set_time": PacketSetTime;
  "start_game": PacketStartGame;
  "add_player": PacketAddPlayer;
  "add_entity": PacketAddEntity;
  "remove_entity": PacketRemoveEntity;
  "add_item_entity": PacketAddItemEntity;
  "take_item_entity": PacketTakeItemEntity;
  "move_entity": PacketMoveEntity;
  "move_player": PacketMovePlayer;
  "rider_jump": PacketRiderJump;
  "update_block": PacketUpdateBlock;
  "add_painting": PacketAddPainting;
  "tick_sync": PacketTickSync;
  "level_sound_event_old": PacketLevelSoundEventOld;
  "level_event": PacketLevelEvent;
  "block_event": PacketBlockEvent;
  "entity_event": PacketEntityEvent;
  "mob_effect": PacketMobEffect;
  "update_attributes": PacketUpdateAttributes;
  "inventory_transaction": PacketInventoryTransaction;
  "mob_equipment": PacketMobEquipment;
  "mob_armor_equipment": PacketMobArmorEquipment;
  "interact": PacketInteract;
  "block_pick_request": PacketBlockPickRequest;
  "entity_pick_request": PacketEntityPickRequest;
  "player_action": PacketPlayerAction;
  "hurt_armor": PacketHurtArmor;
  "set_entity_data": PacketSetEntityData;
  "set_entity_motion": PacketSetEntityMotion;
  "set_entity_link": PacketSetEntityLink;
  "set_health": PacketSetHealth;
  "set_spawn_position": PacketSetSpawnPosition;
  "animate": PacketAnimate;
  "respawn": PacketRespawn;
  "container_open": PacketContainerOpen;
  "container_close": PacketContainerClose;
  "player_hotbar": PacketPlayerHotbar;
  "inventory_content": PacketInventoryContent;
  "inventory_slot": PacketInventorySlot;
  "container_set_data": PacketContainerSetData;
  "crafting_data": PacketCraftingData;
  "crafting_event": PacketCraftingEvent;
  "gui_data_pick_item": PacketGuiDataPickItem;
  "adventure_settings": PacketAdventureSettings;
  "block_entity_data": PacketBlockEntityData;
  "player_input": PacketPlayerInput;
  "level_chunk": PacketLevelChunk;
  "set_commands_enabled": PacketSetCommandsEnabled;
  "set_difficulty": PacketSetDifficulty;
  "change_dimension": PacketChangeDimension;
  "set_player_game_type": PacketSetPlayerGameType;
  "player_list": PacketPlayerList;
  "simple_event": PacketSimpleEvent;
  "event": PacketEvent;
  "spawn_experience_orb": PacketSpawnExperienceOrb;
  "clientbound_map_item_data": PacketClientboundMapItemData;
  "map_info_request": PacketMapInfoRequest;
  "request_chunk_radius": PacketRequestChunkRadius;
  "chunk_radius_update": PacketChunkRadiusUpdate;
  "game_rules_changed": PacketGameRulesChanged;
  "camera": PacketCamera;
  "boss_event": PacketBossEvent;
  "show_credits": PacketShowCredits;
  "available_commands": PacketAvailableCommands;
  "command_request": PacketCommandRequest;
  "command_block_update": PacketCommandBlockUpdate;
  "command_output": PacketCommandOutput;
  "update_trade": PacketUpdateTrade;
  "update_equipment": PacketUpdateEquipment;
  "resource_pack_data_info": PacketResourcePackDataInfo;
  "resource_pack_chunk_data": PacketResourcePackChunkData;
  "resource_pack_chunk_request": PacketResourcePackChunkRequest;
  "transfer": PacketTransfer;
  "play_sound": PacketPlaySound;
  "stop_sound": PacketStopSound;
  "set_title": PacketSetTitle;
  "add_behavior_tree": PacketAddBehaviorTree;
  "structure_block_update": PacketStructureBlockUpdate;
  "show_store_offer": PacketShowStoreOffer;
  "purchase_receipt": PacketPurchaseReceipt;
  "player_skin": PacketPlayerSkin;
  "sub_client_login": PacketSubClientLogin;
  "initiate_web_socket_connection": PacketInitiateWebSocketConnection;
  "set_last_hurt_by": PacketSetLastHurtBy;
  "book_edit": PacketBookEdit;
  "npc_request": PacketNpcRequest;
  "photo_transfer": PacketPhotoTransfer;
  "modal_form_request": PacketModalFormRequest;
  "modal_form_response": PacketModalFormResponse;
  "server_settings_request": PacketServerSettingsRequest;
  "server_settings_response": PacketServerSettingsResponse;
  "show_profile": PacketShowProfile;
  "set_default_game_type": PacketSetDefaultGameType;
  "remove_objective": PacketRemoveObjective;
  "set_display_objective": PacketSetDisplayObjective;
  "set_score": PacketSetScore;
  "lab_table": PacketLabTable;
  "update_block_synced": PacketUpdateBlockSynced;
  "move_entity_delta": PacketMoveEntityDelta;
  "set_scoreboard_identity": PacketSetScoreboardIdentity;
  "set_local_player_as_initialized": PacketSetLocalPlayerAsInitialized;
  "update_soft_enum": PacketUpdateSoftEnum;
  "network_stack_latency": PacketNetworkStackLatency;
  "script_custom_event": PacketScriptCustomEvent;
  "spawn_particle_effect": PacketSpawnParticleEffect;
  "available_entity_identifiers": PacketAvailableEntityIdentifiers;
  "level_sound_event_v2": PacketLevelSoundEventV2;
  "network_chunk_publisher_update": PacketNetworkChunkPublisherUpdate;
  "biome_definition_list": PacketBiomeDefinitionList;
  "level_sound_event": PacketLevelSoundEvent;
  "level_event_generic": PacketLevelEventGeneric;
  "lectern_update": PacketLecternUpdate;
  "video_stream_connect": PacketVideoStreamConnect;
  "client_cache_status": PacketClientCacheStatus;
  "on_screen_texture_animation": PacketOnScreenTextureAnimation;
  "map_create_locked_copy": PacketMapCreateLockedCopy;
  "structure_template_data_export_request": PacketStructureTemplateDataExportRequest;
  "structure_template_data_export_response": PacketStructureTemplateDataExportResponse;
  "update_block_properties": PacketUpdateBlockProperties;
  "client_cache_blob_status": PacketClientCacheBlobStatus;
  "client_cache_miss_response": PacketClientCacheMissResponse;
  "education_settings": PacketEducationSettings;
  "emote": PacketEmote;
  "multiplayer_settings": PacketMultiplayerSettings;
  "settings_command": PacketSettingsCommand;
  "anvil_damage": PacketAnvilDamage;
  "completed_using_item": PacketCompletedUsingItem;
  "network_settings": PacketNetworkSettings;
  "player_auth_input": PacketPlayerAuthInput;
  "creative_content": PacketCreativeContent;
  "player_enchant_options": PacketPlayerEnchantOptions;
  "item_stack_request": PacketItemStackRequest;
  "item_stack_response": PacketItemStackResponse;
  "player_armor_damage": PacketPlayerArmorDamage;
  "code_builder": PacketCodeBuilder;
  "update_player_game_type": PacketUpdatePlayerGameType;
  "emote_list": PacketEmoteList;
  "position_tracking_db_request": PacketPositionTrackingDbRequest;
  "position_tracking_db_broadcast": PacketPositionTrackingDbBroadcast;
  "debug_info": PacketDebugInfo;
  "packet_violation_warning": PacketPacketViolationWarning;
  "motion_prediction_hints": PacketMotionPredictionHints;
  "animate_entity": PacketAnimateEntity;
  "camera_shake": PacketCameraShake;
  "player_fog": PacketPlayerFog;
  "correct_player_move_prediction": PacketCorrectPlayerMovePrediction;
  "item_registry": PacketItemRegistry;
  "filter_text_packet": PacketFilterTextPacket;
  "primitive_shapes": PacketPrimitiveShapes;
  "sync_entity_property": PacketSyncEntityProperty;
  "simulation_type": PacketSimulationType;
  "npc_dialogue": PacketNpcDialogue;
  "edu_uri_resource_packet": PacketEduUriResourcePacket;
  "create_photo": PacketCreatePhoto;
  "update_subchunk_blocks": PacketUpdateSubchunkBlocks;
  "photo_info_request": PacketPhotoInfoRequest;
  "subchunk": PacketSubchunk;
  "subchunk_request": PacketSubchunkRequest;
  "client_start_item_cooldown": PacketClientStartItemCooldown;
  "script_message": PacketScriptMessage;
  "code_builder_source": PacketCodeBuilderSource;
  "ticking_areas_load_status": PacketTickingAreasLoadStatus;
  "dimension_data": PacketDimensionData;
  "agent_action": PacketAgentAction;
  "change_mob_property": PacketChangeMobProperty;
  "lesson_progress": PacketLessonProgress;
  "request_ability": PacketRequestAbility;
  "request_permissions": PacketRequestPermissions;
  "toast_request": PacketToastRequest;
  "update_abilities": PacketUpdateAbilities;
  "update_adventure_settings": PacketUpdateAdventureSettings;
  "death_info": PacketDeathInfo;
  "editor_network": PacketEditorNetwork;
  "feature_registry": PacketFeatureRegistry;
  "server_stats": PacketServerStats;
  "request_network_settings": PacketRequestNetworkSettings;
  "game_test_request": PacketGameTestRequest;
  "game_test_results": PacketGameTestResults;
  "update_client_input_locks": PacketUpdateClientInputLocks;
  "client_cheat_ability": PacketClientCheatAbility;
  "camera_presets": PacketCameraPresets;
  "unlocked_recipes": PacketUnlockedRecipes;
  "camera_instruction": PacketCameraInstruction;
  "compressed_biome_definitions": PacketCompressedBiomeDefinitions;
  "trim_data": PacketTrimData;
  "open_sign": PacketOpenSign;
  "agent_animation": PacketAgentAnimation;
  "refresh_entitlements": PacketRefreshEntitlements;
  "toggle_crafter_slot_request": PacketToggleCrafterSlotRequest;
  "set_player_inventory_options": PacketSetPlayerInventoryOptions;
  "set_hud": PacketSetHud;
  "award_achievement": PacketAwardAchievement;
  "server_post_move": PacketServerPostMove;
  "clientbound_close_form": PacketClientboundCloseForm;
  "serverbound_loading_screen": PacketServerboundLoadingScreen;
  "jigsaw_structure_data": PacketJigsawStructureData;
  "current_structure_feature": PacketCurrentStructureFeature;
  "serverbound_diagnostics": PacketServerboundDiagnostics;
  "camera_aim_assist": PacketCameraAimAssist;
  "container_registry_cleanup": PacketContainerRegistryCleanup;
  "movement_effect": PacketMovementEffect;
  "set_movement_authority": PacketSetMovementAuthority;
  "camera_aim_assist_presets": PacketCameraAimAssistPresets;
  "client_camera_aim_assist": PacketClientCameraAimAssist;
  "client_movement_prediction_sync": PacketClientMovementPredictionSync;
  "update_client_options": PacketUpdateClientOptions;
  "player_video_capture": PacketPlayerVideoCapture;
  "player_update_entity_overrides": PacketPlayerUpdateEntityOverrides;
  "player_location": PacketPlayerLocation;
  "clientbound_controls_scheme": PacketClientboundControlsScheme;
  "server_script_debug_drawer": PacketServerScriptDebugDrawer;
  "serverbound_pack_setting_change": PacketServerboundPackSettingChange;
  "clientbound_data_store": PacketClientboundDataStore;
  "graphics_override_parameter": PacketGraphicsOverrideParameter;
  "serverbound_data_store": PacketServerboundDataStore;
  "clientbound_data_driven_ui_show_screen": PacketClientboundDataDrivenUiShowScreen;
  "clientbound_data_driven_ui_close_screen": PacketClientboundDataDrivenUiCloseScreen;
  "clientbound_data_driven_ui_reload": PacketClientboundDataDrivenUiReload;
  "clientbound_texture_shift": PacketClientboundTextureShift;
  "voxel_shapes": PacketVoxelShapes;
  "camera_spline": PacketCameraSpline;
  "camera_aim_assist_actor_priority": PacketCameraAimAssistActorPriority;
  "resource_packs_ready_for_validation": PacketResourcePacksReadyForValidation;
  "locator_bar": PacketLocatorBar;
  "party_changed": PacketPartyChanged;
  "serverbound_data_driven_screen_closed": PacketServerboundDataDrivenScreenClosed;
  "sync_world_clocks": PacketSyncWorldClocks;
  "clientbound_attribute_layer_sync": PacketClientboundAttributeLayerSync;
  "server_store_info": PacketServerStoreInfo;
  "server_presence_info": PacketServerPresenceInfo;
  "clientbound_update_sound_data": PacketClientboundUpdateSoundData;
  "send_party_destination_cookie": PacketSendPartyDestinationCookie;
  "party_destination_cookie_response": PacketPartyDestinationCookieResponse;
  "set_player_furnace_options": PacketSetPlayerFurnaceOptions;
  "record_started": PacketRecordStarted;
  "clientbound_matchmaking_state": PacketClientboundMatchmakingState;
  "serverbound_stonecutter_set_recipe": PacketServerboundStonecutterSetRecipe;
  "clientbound_stonecutter_set_recipe": PacketClientboundStonecutterSetRecipe;
  "serverbound_matchmaking_cancel": PacketServerboundMatchmakingCancel;
  "set_passenger_of_block": PacketSetPassengerOfBlock;
  "serverbound_cursor_item_drag": PacketServerboundCursorItemDrag;
  "clientbound_play_audio_content": PacketClientboundPlayAudioContent;
  "serverbound_register_audio_content": PacketServerboundRegisterAudioContent;
  "chat": PacketChat;
  "serverbound_request_online_music_playback": PacketServerboundRequestOnlineMusicPlayback;
  "clientbound_online_music_playback_response": PacketClientboundOnlineMusicPlaybackResponse;
  "player_toggle_armor_visibility_request": PacketPlayerToggleArmorVisibilityRequest;
  "clientbound_music_playback_failure": PacketClientboundMusicPlaybackFailure;
  "virtual_container_open": PacketVirtualContainerOpen;
  "virtual_container_close": PacketVirtualContainerClose;
}

export interface ClientBoundPacketParams {
}

export type PacketOf<N extends PacketName> =
  N extends keyof ServerBoundPacketParams ? ServerBoundPacketParams[N] :
  N extends keyof ClientBoundPacketParams ? ClientBoundPacketParams[N] : never

export type AnyPacket =
  { [N in keyof ServerBoundPacketParams]: { name: N; params: ServerBoundPacketParams[N] } }[keyof ServerBoundPacketParams] |
  { [N in keyof ClientBoundPacketParams]: { name: N; params: ClientBoundPacketParams[N] } }[keyof ClientBoundPacketParams]

export type ServerBoundPacketName = keyof ServerBoundPacketParams
export type ClientBoundPacketName = keyof ClientBoundPacketParams
