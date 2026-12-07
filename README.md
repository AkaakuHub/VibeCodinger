<p align="center">
  <img src="./assets/prod/vc-black-web-icon-192x192.png" width="80" height="80" alt="VibeCodinger" />
</p>

# VibeCodinger

VibeCodinger runs coding agents on your own machine and lets you continue a thread from a desktop, browser, or native phone app. It supports Codex, Claude Code, and other [agent providers](./docs/user/providers-acp.md), and gives each thread its own workspace and Git controls.

## Releases

The fork's [GitHub Releases](https://github.com/AkaakuHub/VibeCodinger/releases) page is the distribution location for Windows, Linux, macOS, and iPhone builds. With [Remote AltServer](https://github.com/altstoreio/FAQ/blob/main/release-notes/altstore.md#altstore-23) set up in AltStore Classic, import `VibeCodinger-unsigned.ipa` under **My Apps** to sign and install it on the iPhone.

Start with a server and at least one configured agent. To connect another device securely over Tailscale, use the server's [direct TLS setup](./docs/user/remote-access.md#direct-tls-over-tailscale), then create a one-time code with `vibecodinger pair` and enter it in **Add Environment**.

<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81
## Development
=======
It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, T3 Code can control it.
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412

Use the [development runbook](./docs/operations/00_development.md#first-checkout) to build from source. The [upstream review workflow](./.github/workflows/fork-upstream-review.yml) opens proposals for this fork. Review and merge them in GitHub.

VibeCodinger is an independent fork of the [upstream project](https://github.com/pingdotgg/t3code). The source code is available under the [MIT license](./LICENSE). See the [upstream trademark policy](./TRADEMARK.md).
