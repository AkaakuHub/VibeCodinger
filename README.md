<p align="center">
  <img src="./assets/prod/vc-black-web-icon-192x192.png" width="80" height="80" alt="VibeCodinger" />
</p>

# VibeCodinger

VibeCodinger runs coding agents on your own machine and lets you continue a thread from a desktop, browser, or native phone app. It supports Codex, Claude Code, and other [agent providers](./docs/user/providers-acp.md), and gives each thread its own workspace and Git controls.

## Releases

The fork's [GitHub Releases](https://github.com/AkaakuHub/VibeCodinger/releases) page is the distribution location for Windows, Linux, macOS, and iPhone builds. With [Remote AltServer](https://github.com/altstoreio/FAQ/blob/main/release-notes/altstore.md#altstore-23) set up in AltStore Classic, import `VibeCodinger-unsigned.ipa` under **My Apps** to sign and install it on the iPhone.

Start with a server and at least one configured agent. To connect another device securely over Tailscale, use the server's [direct TLS setup](./docs/user/remote-access.md#direct-tls-over-tailscale), then create a one-time code with `vibecodinger pair` and enter it in **Add Environment**.

<<<<<<< 276e6b39d0472a10295f0ffa7f709aedad8ceeda
## Development
=======
It works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, T3 Code can control it.
>>>>>>> 75eafc51f8e3bf5ac944c8716ae7b99e537fcdc8

Use the [development runbook](./docs/operations/00_development.md#first-checkout) to build from source. The [upstream review workflow](./.github/workflows/fork-upstream-review.yml) opens proposals for this fork. Review and merge them in GitHub.

VibeCodinger is an independent fork of the [upstream project](https://github.com/pingdotgg/t3code). The source code is available under the [MIT license](./LICENSE). See the [upstream trademark policy](./TRADEMARK.md).
