function once(fn) {
  let called = false, result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
const compose = (...fns) => x =>
  fns.reduceRight((acc, f) => f(acc), x);
const pipe = (...fns) => x =>
  fns.reduce((acc, f) => f(acc), x);
