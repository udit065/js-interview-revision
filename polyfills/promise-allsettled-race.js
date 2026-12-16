function allSettled(list) {
  return Promise.all(list.map(p =>
    Promise.resolve(p).then(
      value => ({ status: "fulfilled", value }),
      reason => ({ status: "rejected", reason })
    )));
}
function race(list) {
  return new Promise((resolve, reject) => {
    for (const p of list)
      Promise.resolve(p).then(resolve, reject);
  });
}
