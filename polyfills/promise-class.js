class MyPromise {
  state = "pending";
  waiting = [];
  constructor(executor) {
    const settle = state => value => {
      if (this.state !== "pending") return;
      this.state = state;
      this.value = value;
      this.waiting.forEach(run => run());
    };
    const reject = settle("rejected");
    try { executor(settle("fulfilled"), reject); }
    catch (err) { reject(err); }
  }
}

MyPromise.prototype.then = function (
  onOk = v => v, onErr = e => { throw e; }) {
  return new MyPromise((resolve, reject) => {
    const run = () => queueMicrotask(() => {
      try {
        const ok = this.state === "fulfilled";
        const r = (ok ? onOk : onErr)(this.value);
        if (r instanceof MyPromise)
          r.then(resolve, reject);
        else resolve(r);
      } catch (err) { reject(err); }
    });
    if (this.state === "pending")
      this.waiting.push(run);
    else run();
  });
};
