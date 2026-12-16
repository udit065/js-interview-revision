function deepClone(v, seen = new WeakMap()) {
  if (Object(v) !== v) return v;  // primitive
  if (typeof v === "function") return v;
  if (v instanceof Date) return new Date(v);
  if (seen.has(v)) return seen.get(v);
  const out = Array.isArray(v) ? [] : {};
  seen.set(v, out);      // before recursion
  for (const k of Object.keys(v))
    out[k] = deepClone(v[k], seen);
  return out;
}
