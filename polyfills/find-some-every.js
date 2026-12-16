Array.prototype.myFind = function (cb) {
  for (let i = 0; i < this.length; i++)
    if (cb(this[i], i, this)) return this[i];
};
Array.prototype.mySome = function (cb) {
  for (let i = 0; i < this.length; i++)
    if (cb(this[i], i, this)) return true;
  return false;
};
Array.prototype.myEvery = function (cb) {
  for (let i = 0; i < this.length; i++)
    if (!cb(this[i], i, this)) return false;
  return true;
};
