# Keyframes imported with `@value` are not escaped in `animation`

Minimal reproduction for Rspack built-in CSS modules (`type: "css/module"`), made from
[rspack-repro](https://github.com/web-infra-dev/rspack-repro).

A keyframes name imported from another module with `@value` is substituted into `animation` without CSS escaping.
When `localIdentName` produces a character that needs escaping (here the dot that `[base]` adds), the `@keyframes`
rule gets the escaped name but the `animation` that uses it gets the raw one. The declaration is invalid, the
browser drops it, and the animation never runs. Keyframes defined and used in the same file are escaped correctly,
and webpack escapes both cases.

## Files

- [`src/keyframes.css`](./src/keyframes.css): `@keyframes fade`.
- [`src/card.css`](./src/card.css): `.imported` uses `fade` through `@value fade from "./keyframes.css"`, `.local`
  uses `@keyframes pulse` of the same file.
- [`rspack.config.mjs`](./rspack.config.mjs): `type: "css/module"` and `localIdentName: "[base]__[local]"`.

## Steps

```sh
pnpm install
pnpm run build
```

Open `rspack-dist/main.css` (or `rspack-dist/index.html`: only the `.local` line blinks).

## Actual (`@rspack/core` 2.3.4)

```css
@keyframes keyframes\.css__fade { /* … */ }

.card\.css__imported {
    animation: keyframes.css__fade 1s infinite;   /* not escaped: invalid, dropped by the browser */
}

.card\.css__local {
    animation: card\.css__pulse 1s infinite;      /* escaped */
}
```

In Chromium, `getComputedStyle()` of `.imported` gives `animation-name: none` and `getAnimations()` is empty.

## Expected (what webpack emits, `webpack-dist/main.css`)

```css
.card\.css__imported {
    animation: keyframes\.css__fade 1s infinite;
}
```

With `localIdentName: "[name]__[local]"` the generated names need no escaping and both bundlers produce working CSS.
