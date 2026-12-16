function myCreate(proto) {
  function F() {}
  F.prototype = proto;
  return new F();
}
function myAssign(target, ...sources) {
  if (target == null) throw new TypeError();
  const to = Object(target);
  for (const src of sources)
    for (const k of Object.keys(src ?? {}))
      to[k] = src[k];
  return to;
}
