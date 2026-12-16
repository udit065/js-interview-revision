const sleep = ms =>
  new Promise(r => setTimeout(r, ms));
async function retry(fn, times = 3, wait = 500) {
  for (let i = 1; i <= times; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === times) throw err;
      await sleep(wait * 2 ** (i - 1));
    }
  }
}
