# `$_TSR is not defined` with serialization adapters on Solid 2

`@tanstack/solid-start` 2.0.0-rc.12, `solid-js` 2.0.4. See TanStack/router#8104.

```sh
pnpm install
pnpm build
pnpm start           # http://localhost:4173
```

Open http://localhost:4173 with the console open. The page stays on
"loading" forever and the console shows `ReferenceError: $_TSR is not defined`
(or `Cannot read properties of undefined (reading 'get')`, depending on
timing).

`src/start.ts` registers an adapter for a small `Money` class. The index route
reads `new Money(...)` from an async memo under `<Loading>`. Solid serializes
that value into its own hydration script using the router's seroval plugins,
so the script contains `$_TSR.t.get("money")(1)`. That script runs in `<head>`,
before the router's bootstrap defines `self.$_TSR`, so the browser throws
`ReferenceError: $_TSR is not defined`. The server's value is lost, so the
`<Loading>` never resolves. (Depending on timing the client may compute
the value again instead and show `price: 2` rather than `price: 1`.)

The `plugins` option passed to Solid in
`@tanstack/solid-router/dist/*/ssr/renderOptions.js` causes this.
