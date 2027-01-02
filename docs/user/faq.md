# FAQ

## What do I pay for?

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
No. A harness turns an LLM into an agent (tools, execution loop, and results)—like Claude Code's Agent SDK or Codex App Server. T3 Code drives those harnesses through one fast interface; it does not work without at least one installed agent.

Bring your own: Claude Code, Codex, Cursor, Grok Build, OpenCode, Google Antigravity, Kiro, Pi, Muse Code, fx, or any [ACP agent](./providers-acp.md). See [Provider setup](./install.md#providers). (Longer read: [What is a harness?](https://t3.gg/blog/post/what-is-a-harness))

## Why use T3 Code instead of Claude Code or the Codex app?

We were inspired by the Codex desktop app, Conductor, Claude Desktop, and Cursor Glass, but none met our bar. What you get:

- Bring your own sub. Claude, Codex, and whatever else you already have installed.
- Best in class remote. Run `vibecodinger up` on any box and drive it from anywhere.
- Best in class mobile app.
- Truly 100% open source code (MIT). If we go the wrong direction, fork it under your own branding.

Every harness feels nearly identical in here, so you can stop worrying about harnesses and focus on building :) [Install](./install.md)

## Can I use T3 Code with my Claude Code subscription?

Yes.

## How much does VibeCodinger cost?

The fork is available under the MIT License. Your provider charges under its own plan.

## Can I fork or redistribute T3 Code?

Yes, for the source code. The [MIT License](../../LICENSE) covers source code only—not T3 Code's trademarks, name, wordmark, logos, or icons. Any public fork or build must use its own branding and clearly state that it is unofficial and not affiliated with T3 Tools, Inc. See [TRADEMARK.md](../../TRADEMARK.md).

## Can I connect several machines?

Pair separately with each environment you can reach through the tailnet. [Remote access](./remote-access.md)

## Why is my Claude 5-hour limit draining so fast?

Since v0.1.7, Claude in T3 Code drains your 5-hour limit at the same rate as Claude Code directly (an earlier Anthropic Agent SDK discrepancy has been resolved). If you still see it, [update T3 Code](./updating.md) on the machine running your agents.

## How do I use T3 Code remotely?

Agents run on the machine that hosts VibeCodinger. To connect from another computer or your phone, pair over the tailnet. [Remote access](./remote-access.md#direct-tls-over-tailscale)

## How do I use VibeCodinger on my phone?

Install a native build from the fork and pair it with the server. Keep the host running while you use the phone. [Releases](https://github.com/AkaakuHub/VibeCodinger/releases) · [Remote access](./remote-access.md#direct-tls-over-tailscale)

## Will I get banned for using my subscription?

No. T3 Code stays within the TOS of Claude Code, Codex, Google Antigravity, Grok Build, Cursor, and official ACP bindings.
=======
T3 Code is free. Use your existing Claude Code subscription or another [provider account](./install.md#providers). T3 Connect includes [three host machines](./remote-access.md#more-machines-with-t3-chat). A phone or browser controls a host and doesn't count toward this limit.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

## Can I add a bunch of accounts for one provider?

I don't think T3 Code is the right place to manage a pile of accounts. If we add an auto-switcher, we are risking TOS bans for our users.

A separate work account is fine. Setup for two: [Codex](./providers-codex.md#use-multiple-accounts) · [Claude](./providers-claude.md#multiple-accounts-and-presets). For a bigger pool, manage them outside T3 Code with a self-hosted proxy like [CLIProxyAPI](https://github.com/router-for-me/CLIProxyAPI). I walked through how I use 6 Claude subs and 3 Codex subs in [this video](https://www.youtube.com/watch?v=D8PikZ1KhUo), and wrote up the setup in [this guide](https://gist.github.com/t3dotgg/59a521d2ee8d70aaf90e280c175072af). Hand it to your agent and it will walk you through it. Early apologies if it gets you banned 💀 After you set up a hub, T3 Code can show its pooled limits under Usage. [Connect a hub](./usage.md#connect-a-cliproxyapi-hub)

## Can I use local models or an API key?

See [Claude routers](./providers-claude.md#openrouter-and-local-routers) and [text generation](./text-generation.md) for titles and summaries. Chat requires a configured agent.

## Where does my code go?

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
## Where does my code go?

VibeCodinger connects directly to your host over its configured network route. The host executes your agents and sends their requests to the provider you choose. Product usage reporting has been removed from the fork.
=======
Your host runs the agent, which sends context to its provider. [T3 Connect](./remote-access.md) routes remote sessions through a Cloudflare tunnel when a direct route isn't available. Check [telemetry and mobile diagnostics](./telemetry.md) separately.

## Why is my provider missing?

Check the CLI and sign-in on the host. Set its [Command](./install.md#providers) if the server uses a different `PATH`. For connection failures check [environment diagnostics](./t3-connect-troubleshooting.md).
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

## Open source licenses

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
Enable automatic cleanup or run **Delete now** in **Settings → Worktrees → Cleanup**. See [Storage cleanup](./project-settings.md#storage-cleanup).

## Is there voice input?

Yes—on-device speech on iOS, Android, and macOS 26+ desktop, or via a paired environment on web/desktop/mobile. See [Voice input](./voice-input.md).

## Does it work on Windows, Mac, and Linux?

Yes, all three. Desktop app, CLI, the works. One catch: there is no `vibecodinger` binary for Intel Macs, so use the desktop app there. Windows folks can also run agents inside WSL. [Install](./install.md)

## Why is my provider not showing up?

Usually the provider CLI is not installed, not signed in, or not on the `PATH` of the **server machine** (especially with version managers). Authenticate on the server machine first (e.g. `codex login` or `claude auth login`) and set **Binary path** in **Settings → Providers** if needed.
=======
Open **Settings → About → Legal → Open source licenses → View licenses** or **Settings → About T3 Code → Open source licenses** on mobile. The [MIT license](https://github.com/pingdotgg/t3code/blob/main/LICENSE) covers source code. Public forks need [their own branding](https://github.com/pingdotgg/t3code/blob/main/TRADEMARK.md).
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
