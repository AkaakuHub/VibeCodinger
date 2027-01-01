# Dev container

Run `vp run dev` inside the [container](../../.devcontainer/devcontainer.json).
Use the printed pairing URL through the forwarded web port. If Codespaces rejects it,
set `T3CODE_DEV_ALLOWED_ORIGINS` to the forwarded origin and restart.

<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
## What works

- `vp run dev` (open the printed pairing URL through the forwarded web port; in browser Codespaces, pass the forwarded origin via `VIBECODINGER_DEV_ALLOWED_ORIGINS` if rejected).
- Linux CI checks: focused `vp test run <files>`, `vp lint <files>`, package typechecks, `vp run build:desktop`, and the resource-monitor Cargo build and tests.

## State and caching

`VIBECODINGER_HOME` points at the workspace's gitignored `.vibecodinger`. Named Docker volumes hold the pnpm store and root `node_modules` so container rebuilds stay fast and off slow host bind mounts. The host sees an empty `node_modules`; run tooling inside the container.

## Out of scope

- Windowed Electron development and mobile native builds (Xcode / Android SDK) are host-only; headless desktop bundles and static checks run in the container.
- `vp run dev --share` requires Tailscale, which is not provisioned here.

## Prebuilds

Codespaces prebuilds bake in `onCreateCommand` and `updateContentCommand` automatically. Note that prebuild snapshots exclude named caching volumes, so a prebuild-first workflow may prefer dropping the volume mounts. Outside Codespaces, push a prebuilt image with:

```bash
devcontainer build --workspace-folder . --push true --image-name <registry>/t3code-devcontainer:latest
```
=======
State lives in the workspace's `.t3`. Named volumes hold dependencies and the pnpm store,
so the host and prebuild snapshots miss them. Use the host for windowed Electron and native
mobile builds. The image omits Tailscale.
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
