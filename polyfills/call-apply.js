Function.prototype.myCall =
  function (ctx, ...args) {
    ctx = ctx == null ? globalThis : Object(ctx);
    const key = Symbol();
    ctx[key] = this;     // this = the function
    const result = ctx[key](...args);
    delete ctx[key];
    return result;
  };
Function.prototype.myApply =
  function (ctx, args) {
    return this.myCall(ctx, ...(args ?? []));
  };
