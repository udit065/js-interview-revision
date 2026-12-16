function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (Object(a) !== a || Object(b) !== b)
    return false;
  if (Array.isArray(a) !== Array.isArray(b))
    return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k =>
    Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}
