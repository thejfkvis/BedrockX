const primitives = {
  u8: "number", i8: "number",
  u16: "number", i16: "number",
  u32: "number", i32: "number",
  li16: "number", li32: "number",
  lu16: "number", lu32: "number",
  li64: "bigint", lu64: "bigint",
  u64: "bigint", i64: "bigint",
  lf32: "number", lf64: "number",
  varint: "number", zigzag32: "number",
  varint64: "bigint", zigzag64: "bigint",
  bool: "boolean",
  uuid: "string",
  byterot: "number",
  beargb: "number",
  beargv: "number",
  void: "undefined",
  pstring: "string",
  buffer: "Uint8Array"
};
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
const natives = {
  nbt: "NBT",
  lnbt: "NBT",
  nbtLoop: "NBT",
  restBuffer: "Uint8Array",
  MapInfo: "MapInfo",
  Varint128: "bigint",
  varint128: "bigint"
};
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
const rename = {
  string: "ProtocolString",
  boolean: "ProtocolBool"
};
<<<<<<< HEAD
=======

>>>>>>> f19c51e (Modify typings)
const implicit = new Set([...Object.keys(primitives), ...Object.keys(natives)]);

module.exports = {primitives, natives, rename, implicit };