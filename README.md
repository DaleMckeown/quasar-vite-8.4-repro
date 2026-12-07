# Quasar app-vite with Vite 8.4

A minimal reproduction for [quasarframework/quasar#18632](https://github.com/quasarframework/quasar/issues/18632): `@quasar/app-vite` 3.10.4 depends on `vite: ~8.3.6`, so a project whose own `vite` is on 8.4 installs two copies of Vite and `quasar.config.ts` fails to type-check.

It is the Quasar TypeScript app template with `vite` and `@vitejs/plugin-vue-jsx` added as dev dependencies, and `vueJsx()` passed in `build.vitePlugins`.

## Steps

1. Run `pnpm install`.
2. Run `pnpm typecheck`: it fails with TS2345 in `quasar.config.ts`, because the plugin is typed against Vite 8.4 and `vitePlugins` against app-vite's Vite 8.3.
3. Set `vite` to `~8.3.6` in `package.json`, run `pnpm install` again, and `pnpm typecheck` passes.
