async function runLimited(tasks, limit) {
  const out = [];
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      out[i] = await tasks[i]();
    }
  }
  await Promise.all(
    Array.from({ length: limit }, worker));
  return out;
}
