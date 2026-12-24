const primitive = name => ({ kind: "primitive", name });
const native = name => ({ kind: "native", name });
const named = name => ({ kind: "named", name });
const voidNode = () => ({ kind: "void" });
const literal = value => ({ kind: "literal", value });
const container = fields => ({ kind: "container", fields });
const array = (countType, element) => ({ kind: "array", countType, element });
const pstring = (countType, encoding) => ({ kind: "pstring", countType, encoding });
const buffer = countType => ({ kind: "buffer", countType });
const switchNode = (compareTo, cases, def) => ({ kind: "switch", compareTo, cases, default: def });
const mapper = (underlying, mappings) => ({ kind: "mapper", underlying, mappings });
const option = inner => ({ kind: "option", inner });
const bitflags = (underlying, flags, big) => ({ kind: "bitflags", underlying, flags, big: !!big });
const bitfield = body => ({ kind: "bitfield", body });
const encapsulated = (lengthType, inner) => ({ kind: "encapsulated", lengthType, inner });
const unionNode = parts => ({ kind: "union", parts });

module.exports = {
  primitive, native, named, voidNode, literal, container, array,
  pstring, buffer, switchNode, mapper, option, bitflags, bitfield,
  encapsulated, unionNode
};