function promiseAll(list) {
  return new Promise((resolve, reject) => {
    const out = [];
    let done = 0;
    if (!list.length) return resolve(out);
    list.forEach((p, i) => {
      Promise.resolve(p).then(v => {
        out[i] = v;
        if (++done === list.length) resolve(out);
      }, reject);
    });
  });
}
