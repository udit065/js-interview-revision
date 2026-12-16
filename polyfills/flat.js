Array.prototype.myFlat = function (depth = 1) {
  const out = [];
  for (const x of this) {
    if (Array.isArray(x) && depth > 0)
      out.push(...x.myFlat(depth - 1));
    else out.push(x);
  }
  return out;
};
