Array.prototype.myMap = function (cb) {
  const out = [];
  for (let i = 0; i < this.length; i++) {
    out.push(cb(this[i], i, this));
  }
  return out;
};
