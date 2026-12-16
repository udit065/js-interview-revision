class EventEmitter {
  map = new Map();
  get(n) { return this.map.get(n) ?? []; }
  on(n, fn) {
    this.map.set(n, [...this.get(n), fn]);
  }
  off(n, fn) {
    const l = this.get(n).filter(f => f !== fn);
    this.map.set(n, l);
  }
  emit(n, ...args) {
    this.get(n).forEach(f => f(...args));
  }
}
