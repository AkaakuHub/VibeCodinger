# VibeCodinger Mobile Terminal Native Module

This local Expo module owns the native terminal surface for the mobile app.

The JavaScript contract is intentionally small:

- input from the native surface is emitted as `{ data: string }`
- resize from the native surface is emitted as `{ cols: number, rows: number }`
- remote PTY output is delivered by the existing `WsRpcClient.terminal` RPC stream

<<<<<<< 620b153ec8b042a15c54d4a42586f7ddddb912ce:apps/mobile/modules/vibecodinger-terminal/README.md
The iOS implementation uses the vendored `GhosttyKit.xcframework` built from VVTerm's Ghostty
custom-I/O and live-padding branch. `VibeCodingerTerminalView` owns a `libghostty` surface and uses that
callback I/O model:

1. initialize libghostty once for the process
2. create one Ghostty app and surface per native view
3. feed remote output into the surface with `ghostty_surface_feed_data`
4. send user input back to JS with the write callback
5. emit Ghostty's measured terminal size through `onResize`

Android implements the same view contract with upstream `libghostty-vt` for terminal state, parsing,
reflow, and scrollback. An Android Canvas view renders compact snapshots produced by the JNI bridge,
so the React Native screen and RPC code stay platform-neutral.
=======
Both platforms use upstream `libghostty-vt` for terminal state, parsing, reflow, and scrollback,
pinned to the same revision as the web terminal (`native/libghostty-vt/VERSION`). iOS links the
official XCFramework and draws the render state in UIKit (`VTTerminalViewport`). Android renders
compact snapshots produced by its JNI bridge on a Canvas view. Either way, the React Native screen
and RPC code stay platform-neutral.
>>>>>>> 2bf81d324be39795c6fc9f49f4aeaed581c9ae6c:apps/mobile/modules/t3-terminal/README.md

Vendored Ghostty revision and license details are in `THIRD_PARTY_NOTICES.md`.

## Refreshing libghostty-vt for iOS

The checked-in `Vendor/libghostty-vt/ghostty-vt.xcframework` holds the iOS slices of the official
libghostty-vt release. To refresh it, run:

```bash
<<<<<<< 620b153ec8b042a15c54d4a42586f7ddddb912ce:apps/mobile/modules/vibecodinger-terminal/README.md
apps/mobile/modules/vibecodinger-terminal/scripts/build-libghostty-ios16.sh
=======
apps/mobile/modules/t3-terminal/scripts/vendor-libghostty-vt-ios.sh
>>>>>>> 2bf81d324be39795c6fc9f49f4aeaed581c9ae6c:apps/mobile/modules/t3-terminal/README.md
```

The script verifies the upstream ZIP checksum and checks the release revision against the shared pin.

## Rebuilding libghostty-vt for Android

The checked-in Android shared libraries and headers are pinned to the revision recorded in
`native/libghostty-vt/VERSION` at the repository root. Set `ANDROID_NDK_HOME` and run:

```bash
apps/mobile/modules/vibecodinger-terminal/scripts/build-libghostty-android.sh
```

The script downloads Zig 0.17.0 when needed, checks out the pinned upstream Ghostty revision, and
rebuilds all four Android ABIs with 16 KB page-size support.
