function debounce(fn, ms) {
  let t;
  return (...a) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...a), ms);
  };
}
function throttle(fn, ms) {
  let wait = false;
  return (...a) => {
    if (wait) return;
    fn(...a); wait = true;
    setTimeout(() => (wait = false), ms);
  };
}
