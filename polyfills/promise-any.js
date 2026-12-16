function any(list) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let failed = 0;
    const fail = () => reject(
      new AggregateError(errors, "All failed"));
    if (!list.length) return fail();
    list.forEach((p, i) => {
      Promise.resolve(p).then(resolve, e => {
        errors[i] = e;
        if (++failed === list.length) fail();
      });
    });
  });
}
