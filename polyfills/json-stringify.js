function stringify(v) {
  if (v === undefined || typeof v === "function")
    return undefined;
  if (typeof v === "string") return `"${v}"`;
  if (v === null || typeof v === "boolean")
    return String(v);
  if (typeof v === "number")
    return Number.isFinite(v) ? `${v}` : "null";
  if (Array.isArray(v))
    return `[${v.map(x => stringify(x) ?? "null")}]`;
  const parts = Object.keys(v)
    .filter(k => stringify(v[k]) !== undefined)
    .map(k => `"${k}":${stringify(v[k])}`);
  return `{${parts}}`;
}
