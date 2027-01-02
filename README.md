<p align="center">
  <img src="./assets/prod/vc-black-web-icon-192x192.png" width="80" height="80" alt="VibeCodinger" />
</p>

# VibeCodinger

VibeCodinger runs coding agents on your own machine and lets you continue a thread from a desktop, browser, or native phone app. It supports Codex, Claude Code, and other [agent providers](./docs/user/providers-acp.md), and gives each thread its own workspace and Git controls.

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
## Releases
=======
<p align="center">
  <a href="https://t3.codes/download"><strong>Download</strong></a> ·
  <a href="https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824">iOS</a> ·
  <a href="https://play.google.com/store/apps/details?id=com.t3tools.t3code">Android</a> ·
  <a href="https://app.t3.codes">Web</a> ·
  <a href="./docs/user/README.md">Docs</a> ·
  <a href="https://discord.gg/jn4EGJjrvv">Discord</a>
</p>
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

The fork's [GitHub Releases](https://github.com/AkaakuHub/VibeCodinger/releases) page is the distribution location for Windows, Linux, macOS, and iPhone builds. With [Remote AltServer](https://github.com/altstoreio/FAQ/blob/main/release-notes/altstore.md#altstore-23) set up in AltStore Classic, import `VibeCodinger-unsigned.ipa` under **My Apps** to sign and install it on the iPhone.

Start with a server and at least one configured agent. To connect another device securely over Tailscale, use the server's [direct TLS setup](./docs/user/remote-access.md#direct-tls-over-tailscale), then create a one-time code with `vibecodinger pair` and enter it in **Add Environment**.

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
## Development

Use the [development runbook](./docs/operations/00_development.md#first-checkout) to build from source. The [upstream review workflow](./.github/workflows/fork-upstream-review.yml) opens proposals for this fork. Review and merge them in GitHub.

VibeCodinger is an independent fork of the [upstream project](https://github.com/pingdotgg/t3code). The source code is available under the [MIT license](./LICENSE). See the [upstream trademark policy](./TRADEMARK.md).
=======
Use your existing agent subscription or API key. T3 Code is free and open source.

## Install

### Desktop app

[Download T3 Code](https://t3.codes/download) for macOS, Windows, or Linux. See [package managers, WSL and AppImage](./docs/user/install.md#desktop-app).

### Command line

This installs the `t3` command. Run `t3` to start the server and open the web app.

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://t3.codes/install.ps1 | iex
```

To try it once without an install, run `npx t3@latest`.

### Phone

Get the app from the [App Store](https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824) or [Google Play](https://play.google.com/store/apps/details?id=com.t3tools.t3code). Then follow [remote access](./docs/user/remote-access.md) to connect it to your computer.

### Sign in to an agent

On the machine with your code, choose **Set up** on the Welcome page or open [Settings → Providers](./docs/user/install.md#providers). Sign in to one agent, open a folder and start a [new thread](./docs/user/thread-sidebar.md).

## Documentation

[All user guides](./docs/user/README.md#documentation-index) · [Permissions](./docs/user/permission-modes.md) · [Source control](./docs/user/source-control.md) · [Outside agents](./docs/user/outside-agents.md) · [FAQ](./docs/user/faq.md) · [Contributor docs](./docs/README.md#working-on-t3-code)

## Contributing

We have limited review capacity. Small, focused fixes are the most likely to be merged. Features need an approved discussion first.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request.
- Put feature requests in [Ideas](https://github.com/pingdotgg/t3code/discussions/categories/ideas).
- Build from source with the [development runbook](./docs/operations/00_development.md#first-checkout). The [architecture overview](./docs/internals/01_architecture.md) explains how it works.
- Get help in [Discord](https://discord.gg/jn4EGJjrvv).

## License

The source code in this repository is licensed under the [MIT License](./LICENSE).

## Trademarks and forks

The MIT license applies **only to the source code**. It does not grant any rights to T3 Tools, Inc.'s trademarks, branding, or trade dress, including the **T3 Code** name, wordmark, logos, and application icons.

If you fork, redistribute, or build on T3 Code's source code:

- **Use your own branding.** Replace the T3 Code name, wordmark, logos, and application icons in any public fork, redistributed build, website, package, or app store listing.
- **Be explicitly clear that your project is unofficial.** Do not use the T3 Code name, wordmark, logo, or branding in your own projects without making it unmistakably clear that your project is unofficial and not affiliated with or endorsed by T3 Tools, Inc.

Using our name, wordmark, logo, or branding in a way that suggests official status or affiliation is trademark infringement and unlawful. **Any project indicating or implying that it is an official version of T3 Code when it is not will be pursued to the full extent of the law.**

See [TRADEMARK.md](./TRADEMARK.md) for the full trademark and branding policy.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
