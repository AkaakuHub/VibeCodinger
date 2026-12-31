# Install VibeCodinger

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
VibeCodinger runs coding agents on your computer and lets you control them from its
desktop, web, or mobile app. Set up the machine where the agents will work first.

## Requirements

You need an installed, authenticated provider before starting a thread. You can
launch VibeCodinger and configure providers afterwards.
=======
[Download the desktop app](https://t3.codes/download) or install the CLI below on the computer with your code. For local use, choose **Skip for now** at T3 Connect sign-in. On the Welcome page choose **Set up** for one [provider](#providers), install it if needed and sign in. Choose **Start**, open a folder and select [New thread](./thread-sidebar.md#start-a-thread).
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446

## Command line

Install the `t3` command to `~/.local/bin`:

```bash
curl -fsSL https://raw.githubusercontent.com/AkaakuHub/VibeCodinger/main/scripts/install.sh | sh
```

```powershell
irm https://raw.githubusercontent.com/AkaakuHub/VibeCodinger/main/scripts/install.ps1 | iex
```

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
This installs the `vibecodinger` command to `~/.local/bin`. If that folder is not on your
`PATH` yet, the installer says so and, for zsh, bash on Linux, and fish, prints
a command to add it. On Windows, `vibecodinger` works in the same PowerShell window right
away; add the folder to your `PATH` for new windows. If a `vibecodinger` that the
installer or the desktop app did not create is already there, it leaves that
one alone and stops. Set `VIBECODINGER_CHANNEL=nightly` to install the nightly train, or
`VIBECODINGER_VERSION` to pin an exact version.

| Task                                  | Command                                                                           |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| Start the server and open the web app | `vibecodinger`                                                                    |
| Start the server without a browser    | `vibecodinger serve`                                                              |
| Use it from your other devices        | `vibecodinger up` ([details](./remote-access.md))                                 |
| Keep it running in the background     | `vibecodinger service install` ([details](./background-service.md))               |
| Move to the newest release            | `vibecodinger update`                                                             |
| Reclaim database space                | `vibecodinger doctor` ([details](./background-service.md#reclaim-database-space)) |
| Remove it again                       | `vibecodinger uninstall`                                                          |

Run `vibecodinger help` or `vibecodinger --help` for the full reference. To start in a new working
directory, use an explicit path such as `vibecodinger ./my-project`. A bare directory name
is accepted only if it already exists.

If `vibecodinger` or `vibecodinger start` reports an already running server, run the `vibecodinger pair`
command it names and open the pairing URL to connect to that server. Stop it
before starting a replacement, or use a different `--base-dir` for an
independent server.

### Intel Macs

There is no `vibecodinger` executable for Intel Macs (the desktop app is available). To
run a server there, build it from source with `vp`, which provides the Node version it needs
([Install vp](../operations/00_development.md#first-checkout)):

```bash
git clone https://github.com/AkaakuHub/VibeCodinger
=======
Set `T3CODE_CHANNEL=nightly` for nightly builds or `T3CODE_VERSION=<ver>` to pin a version. On macOS and Linux, if the desktop app already set up a newer `t3`, the script keeps it unless you set one of these. To try once without installing, run `npx t3@latest` (requires Node.js; always runs the latest stable release).

Run `t3` to open the web app, `t3 serve` for a headless server or [`t3 up`](./remote-access.md) for remote access. If a server already owns this data directory, use `t3 pair` to connect. See the [CLI reference](./cli.md).

### Intel Macs

Use the [desktop app](https://t3.codes/download). There is no standalone `t3` binary for Intel Macs. To run a server from source, [set up Node and Vite+](https://github.com/pingdotgg/t3code/blob/main/docs/operations/00_development.md#first-checkout), then run:

```sh
git clone https://github.com/pingdotgg/t3code
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
cd t3code && vp i && vp run build:desktop
node apps/server/dist/bin.mjs
```

`vibecodinger update` and the background service do not apply to a server run this way;
update it with `git pull` and a rebuild.

## Desktop app

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
Download the installer for your operating system and architecture from
[GitHub Releases](https://github.com/AkaakuHub/VibeCodinger/releases).
=======
Choose your installer on the [download page](https://t3.codes/download) or install via a package manager:
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446

### Linux

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
Choose the AppImage for your architecture. Replace `VibeCodinger.AppImage`
with the exact filename you downloaded.
=======
If you haven't added the Extras bucket, run `scoop bucket add extras` before installing with Scoop.

- **Ubuntu and Debian**: Install the `.deb` package. T3 Code asks for your password when it installs an update.
- **Linux AppImage**: Make the file executable and run it directly (`chmod +x ./T3-Code-*.AppImage && ./T3-Code-*.AppImage`). Extracted copies cannot update themselves. If you already extracted the app, point your shortcut to the original AppImage. On Ubuntu or Debian, you can also install the `.deb` and use its launcher.
- **Arch Linux**: Update AUR packages with your AUR helper (`yay -Syu`).
- **NixOS / Home Manager**: Add `pkgs.t3code` to `environment.systemPackages` or `home.packages` (`t3code-desktop` launches the app; `t3` is included). Update via Nix rather than the in-app updater.
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446

```bash
chmod +x ./VibeCodinger.AppImage
./VibeCodinger.AppImage
```

### The `vibecodinger` command

The desktop app includes the `vibecodinger` command-line tool. A new install sets it up
on first launch; after an update, or any time, choose **Install** next to
**vibecodinger command** in **Settings → About**. On macOS and Linux it adds a `vibecodinger` link
in `~/.local/bin` (or `~/bin`); on Windows it adds the app's command folder to
your `PATH`. Open a new terminal afterwards. If the folder is not on your
`PATH`, **Add to PATH** on the Welcome page or in **Settings → About** adds one
line to your shell's startup file. **Remove** takes it off, and the app does not
add it again. If you already have another `vibecodinger`, it stays as it is.

### Windows Subsystem for Linux

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
Choose a WSL distro in **Settings → Sharing & access** to run agents and projects
there. Install the provider CLIs inside that distro. VibeCodinger installs its own
server runtime there automatically; the first launch after an app update can
take longer.

### Open a project from a terminal

With the desktop app already running on the same machine:

```bash
vibecodinger app
```

This opens a new thread for the current directory, adding the project if needed.
Pass a path, such as `vibecodinger app ../my-project`, to open another directory. It requires
the desktop app, so a standalone server or an SSH session is not enough. If the
command cannot reach the app, start or update the desktop app and try again.

### Drop a folder on the sidebar

Drag one or more folders from Finder, Explorer, or your file manager onto the
sidebar. Each one opens as a project on this computer, the same as `vibecodinger app`.
Files dropped on a thread still attach to that thread. Browsers do not share
folder paths, so in the web app use **Add project** instead.
=======
Select a WSL distro in **Settings → Sharing & access** to run agents and projects inside WSL (install provider CLIs inside that distro). T3 Code manages its own server runtime inside WSL automatically. With **WSL only** on, the `t3` command installs inside that distro, where it uses the same server and data as the app.
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446

## Mobile app

Download the unsigned iPhone IPA from the fork's
[GitHub Releases](https://github.com/AkaakuHub/VibeCodinger/releases) and sign it before
installing it. Pair with your host over
[Tailscale](./remote-access.md#direct-tls-over-tailscale).

If the app crashes during launch, open Settings → Diagnostics on the next launch
that succeeds. It lists startup crashes from the last 7 days with the error and
component stack that store crash reports leave out. Copy the report and paste it
into a GitHub issue. Error messages can quote values from the app, so read it over
before sharing.

## Providers

In **Settings → Providers**, select the machine running your agents. Choose **Add provider** for another account. If the service can't find a working CLI, set **Command** to its absolute path on that machine.

<<<<<<< 969ac064d81582e012a94a10faf7c7e74cd1d065
| Provider            | Install and authenticate                                                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex               | [Connect with ChatGPT](./providers-codex.md#connect-with-chatgpt), or install [Codex CLI](https://developers.openai.com/codex/cli) and run `codex login`. |
| Claude              | Install [Claude Code](https://claude.com/product/claude-code), then run `claude auth login`.                                                              |
| Cursor              | Install [Cursor CLI](https://cursor.com/cli), then run `agent login`.                                                                                     |
| Grok Build          | Install [Grok Build CLI](https://x.ai/cli), then run `grok login`.                                                                                        |
| Kiro                | Install [Kiro CLI](https://kiro.dev/docs/cli/), then run `kiro-cli login`.                                                                                |
| OpenCode            | Install [OpenCode](https://opencode.ai), then run `opencode auth login`.                                                                                  |
| Antigravity         | Install and sign in with Google from VibeCodinger's provider settings.                                                                                    |
| Pi                  | Install [Pi](./providers-pi.md#set-up-pi) with Node.js 22.19 or newer, then run `pi` and `/login`.                                                        |
| Muse Code           | Install [Muse Code](https://dev.meta.ai/docs/muse-code) on the server, run `muse login`, then enable it in Settings → Providers.                          |
| fx                  | Install [fx](https://fx.sh) with `curl -fsSL https://fx.sh/setup.sh \| bash`, then run `fx login`.                                                        |
| ACP Registry agents | Add GitHub Copilot and other [ACP agents](./providers-acp.md#add-an-agent) from **Settings → Providers → Add provider → Show more**.                      |

Provider CLIs must be on the server's `PATH`. If VibeCodinger cannot find one, set its
**Binary path** in provider settings, especially when using a version manager.
Cursor's executable is `cursor-agent`, although its login command is
`agent login`. Codex connected through ChatGPT and Antigravity can use their
managed runtimes without a `PATH` entry.

VibeCodinger warns when a provider version has known compatibility problems with your
release. Check **Settings → Providers** on that environment for the recommended
version or range. When its package manager supports installing a specific version,
you can install the recommendation there. Otherwise use the provider's installer
on the environment's machine. An unlisted version is unverified.

When a provider CLI is behind its latest release, its provider card shows the
available version. **Update now** runs the installer that owns the CLI
(Homebrew, mise, or a global npm, pnpm, Yarn, Bun, Volta, or Vite+ install), or
the CLI's own update command when VibeCodinger cannot tell. Claude, Codex, and
OpenCode installs VibeCodinger cannot identify stay manual: update them through the
installer you used. VibeCodinger runs `mise upgrade`
only for a tool your mise config requests as `latest` when the provider's binary
path is a mise shim or under the tool's `installs/<tool>/latest` link; update a
pinned version, or a path into one version's directory, through mise yourself.
Update a CLI installed with Nix through Nix.
Cursor and Antigravity update with VibeCodinger. Homebrew and Chocolatey installs
compare against the version their package manager offers, which can trail the
npm release; update Claude installed with Chocolatey through Chocolatey.

The managed runtimes for Antigravity and for Codex connected through ChatGPT
first install the release VibeCodinger tested. When VibeCodinger finds a newer compatible
release, their setup in **Settings → Providers** offers an update.

Add another provider instance for a separate account or configuration. Each
instance can have its own environment variables, such as API keys or a custom
base URL. Mark secret values as sensitive; after saving, VibeCodinger does not display
their original values.

For provider-specific setup and accounts, see [Codex](./providers-codex.md),
[Claude](./providers-claude.md), [OpenCode](./providers-opencode.md),
[Antigravity](./providers-antigravity.md), [Kiro](./providers-kiro.md),
[Pi](./providers-pi.md), [Muse Code](./providers-muse.md), [fx](./providers-fx.md), and
[ACP Registry agents](./providers-acp.md).

### Provider check timeouts

If a provider works in its CLI but VibeCodinger reports a timeout while checking it,
allow more time in the VibeCodinger server's environment. For example, give Codex and
Claude readiness checks 60 seconds:

```bash
VIBECODINGER_CODEX_PROBE_TIMEOUT_MS=60000 VIBECODINGER_CLAUDE_PROBE_TIMEOUT_MS=60000 vibecodinger serve
```

For a remote environment, set these on the machine running the VibeCodinger server.
Keep them in your launcher or service configuration to retain them across
updates, then restart the server. For systemd, add
`Environment=VIBECODINGER_CODEX_PROBE_TIMEOUT_MS=60000` under `[Service]` in a service
override, reload systemd, and restart the service. Provider instances can also
set their own overrides in Settings → Providers.

Each variable extends that provider's readiness-probe deadlines; a phase whose
default is already longer keeps its default. Providers with several phases can
take longer than one deadline in total. Values must be whole milliseconds no
greater than 2147483647; unset or invalid values keep the defaults.

| Provider            | Environment variable                         |
| ------------------- | -------------------------------------------- |
| Codex               | `VIBECODINGER_CODEX_PROBE_TIMEOUT_MS`        |
| Claude              | `VIBECODINGER_CLAUDE_PROBE_TIMEOUT_MS`       |
| Cursor              | `VIBECODINGER_CURSOR_PROBE_TIMEOUT_MS`       |
| Antigravity         | `VIBECODINGER_ANTIGRAVITY_PROBE_TIMEOUT_MS`  |
| Grok                | `VIBECODINGER_GROK_PROBE_TIMEOUT_MS`         |
| Kiro                | `VIBECODINGER_KIRO_PROBE_TIMEOUT_MS`         |
| fx                  | `VIBECODINGER_FX_PROBE_TIMEOUT_MS`           |
| Pi                  | `VIBECODINGER_PI_PROBE_TIMEOUT_MS`           |
| Muse Code           | `VIBECODINGER_MUSE_PROBE_TIMEOUT_MS`         |
| OpenCode            | `VIBECODINGER_OPENCODE_PROBE_TIMEOUT_MS`     |
| ACP Registry agents | `VIBECODINGER_ACP_REGISTRY_PROBE_TIMEOUT_MS` |

Longer deadlines also take longer to report a stalled check. These overrides
cover readiness and discovery, including OpenCode server startup. Usage and
config enrichment retain their own shorter limits. Turn execution, package
installation, update checks, and shutdown limits keep their existing behavior.

## Next steps

- [User guide index](./README.md): overview of how T3 Code works.
- [Working with threads](./thread-sidebar.md): start tasks and organize parallel work.
- [Permission modes](./permission-modes.md): control when agents ask before acting.
- [Remote access](./remote-access.md): connect from another device.
- [Running in the background](./background-service.md): keep a host available.
- [Updating VibeCodinger](./updating.md): update the app and connected servers.
- [Managed policy](./managed-policy.md): configure VibeCodinger for everyone on a machine.
=======
| Provider           | Install and authenticate                                                                                                                | Guide                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **Codex**          | **Set up** on the Welcome page installs [Codex CLI](https://developers.openai.com/codex/cli) and signs in, or run `codex login`.        | [Codex](./providers-codex.md)             |
| **Claude**         | **Set up** on the Welcome page installs [Claude Code](https://claude.com/product/claude-code) and signs in, or run `claude auth login`. | [Claude](./providers-claude.md)           |
| **Grok Build**     | Enable Grok Build and sign in in Settings, or set `CURSOR_API_KEY`.                                                                     | [Grok Build](./providers-grok.md)         |
| **Antigravity**    | **Set up** on the Welcome page installs Google's CLI (or the managed runtime) and signs in with Google.                                 | [Antigravity](./providers-antigravity.md) |
| **OpenCode**       | Install [OpenCode](https://opencode.ai) and run `opencode auth login`.                                                                  | [OpenCode](./providers-opencode.md)       |
| **Kiro**           | Install [Kiro CLI](https://kiro.dev/docs/cli/) and run `kiro-cli login`.                                                                | [Kiro](./providers-kiro.md)               |
| **Pi**             | Install [Pi](./providers-pi.md) (Node.js 22.19+) and run `pi` → `/login`.                                                               | [Pi](./providers-pi.md)                   |
| **Muse Code**      | Install [Muse Code](https://dev.meta.ai/docs/muse-code) and run `muse login`.                                                           | [Muse Code](./providers-muse.md)          |
| **fx**             | Install [fx](https://fx.sh) and run `fx login`.                                                                                         | [fx](./providers-fx.md)                   |
| **GitHub Copilot** | Install the [Copilot CLI](./providers-copilot.md) (`npm install -g @github/copilot`), then sign in from the Welcome page or Settings.   | [GitHub Copilot](./providers-copilot.md)  |
| **ACP Registry**   | Add other agents in **Settings → Providers → Add provider → More agents**.                                                              | [ACP](./providers-acp.md)                 |

### Provider check timeouts

If a working CLI times out, set `T3CODE_CODEX_PROBE_TIMEOUT_MS=60000` on the server or in [`service.env`](./background-service.md#configure-the-service-environment) and restart. Replace `CODEX` with `CLAUDE`, `CURSOR` (Grok Build), `ANTIGRAVITY`, `KIRO`, `FX`, `PI`, `MUSE`, `OPENCODE`, `COPILOT` or `ACP_REGISTRY`.

## Import projects and conversations

Open **Settings → Projects → Import projects and their threads** on the right environment, or **Settings → About → Welcome page → Open**. Choose **Review all** for Claude Code, Codex and Pi sessions active in the last 30 days. Enable Pi under **Add more agents** first. For your home, Downloads or temp directory, add the folder as a project first.

Repeat for more than 100 conversations or 4 GiB per project. Import skips duplicates and inactive sessions older than 30 days. It also skips sessions over 4 GiB, 100,000 records or 32 MiB of retained history. Imported threads keep the first prompt and recent messages (200 total), omitting attachments and tool activity. For an old T3 database, see [V1 recovery](./updating.md#recover-v1-threads).
>>>>>>> edf1664e3915d0278b07286584b31cc83f0ae446
