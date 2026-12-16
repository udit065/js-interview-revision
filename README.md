# JavaScript interview revision

A 77-slide revision deck: definitions in interview language, a short example for each topic, and common mistakes to avoid.

**Read it online:** https://udit065.github.io/js-interview-revision/

It works on phones, tablets and desktops. Use the Topics button to jump to a section.

## Polyfills

The [`polyfills`](polyfills) folder has interview-style versions of common JavaScript methods and utilities:

- [map](polyfills/map.js)
- [filter-reduce](polyfills/filter-reduce.js)
- [find-some-every](polyfills/find-some-every.js)
- [flat](polyfills/flat.js)
- [call-apply](polyfills/call-apply.js)
- [bind](polyfills/bind.js)
- [new-instanceof](polyfills/new-instanceof.js)
- [object-create-assign](polyfills/object-create-assign.js)
- [deep-clone](polyfills/deep-clone.js)
- [deep-equal](polyfills/deep-equal.js)
- [promise-all](polyfills/promise-all.js)
- [promise-allsettled-race](polyfills/promise-allsettled-race.js)
- [promise-any](polyfills/promise-any.js)
- [promise-class](polyfills/promise-class.js)
- [debounce-throttle](polyfills/debounce-throttle.js)
- [memoize](polyfills/memoize.js)
- [once-compose-pipe](polyfills/once-compose-pipe.js)
- [curry](polyfills/curry.js)
- [event-emitter](polyfills/event-emitter.js)
- [retry](polyfills/retry.js)
- [concurrency-limit](polyfills/concurrency-limit.js)
- [set-interval](polyfills/set-interval.js)
- [json-stringify](polyfills/json-stringify.js)

These are for learning. They skip some edge cases that the built-in versions handle.

## Run the tests

Needs Node.js 18 or later.

```
npm test
```
