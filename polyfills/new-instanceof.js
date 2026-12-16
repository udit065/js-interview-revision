function myNew(Fn, ...args) {
  const obj = Object.create(Fn.prototype);
  const res = Fn.apply(obj, args);
  return Object(res) === res ? res : obj;
}
function myInstanceOf(obj, Fn) {
  if (Object(obj) !== obj) return false;
  let p = Object.getPrototypeOf(obj);
  while (p) {
    if (p === Fn.prototype) return true;
    p = Object.getPrototypeOf(p);
  }
  return false;
}
