Function.prototype.myBind =
  function (ctx, ...a) {
    const fn = this;
    return (...b) => fn.apply(ctx, [...a, ...b]);
  };
