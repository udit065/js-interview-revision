function myInterval(fn, ms) {
  let id, stopped = false;
  const tick = () => {
    fn();
    if (!stopped) id = setTimeout(tick, ms);
  };
  id = setTimeout(tick, ms);
  return () => {
    stopped = true;
    clearTimeout(id);
  };
}
