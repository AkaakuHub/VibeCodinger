# Welcome page

The Welcome page runs on a fresh local installation to help you verify an agent, optionally import existing projects and conversations, and connect the mobile app. Only one ready agent is required to start.

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
To see the page again, go to **Settings → About → Welcome page** and select
**Open**. Direct links, such as Settings, open normally before setup is done.

The hosted app at app.t3.codes does not open the page. With no computer connected,
it asks you to sign in to T3 Connect, then to install T3 Code and run
`vibecodinger connect` on your computer. From home, it adds compatible computers linked to your account and
opens the app. To add more computers later, use **Settings → Environments**.

If T3 Code cannot confirm the workspace during startup, it shows
**Still connecting** instead of opening the app. Select **Reload** to try again.

If T3 Code cannot read your saved settings, it shows **Could not read settings**.
Select **Retry** after storage becomes available. Setup does not replace
unreadable settings with defaults.
=======
- On a fresh desktop install, it first offers an optional sign-in to T3 Connect. Signing in opens T3 Connect setup, where you choose what to share. **Skip for now** goes straight to agent setup, and you can sign in later from the bottom of the Settings sidebar.
- Reopen it anytime from **Settings → About → Welcome page → Open**.
- To import more projects later, open **Settings → Projects → Import projects and their threads**. It scans the environment shown there and opens the full project list; pick another environment in Settings to import from it.
- Hosted `app.t3.codes` skips this page and prompts you to sign in to T3 Connect and run `t3 connect` on your computer instead.
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

## Agents

Claude Code, Codex, and Antigravity are always listed first. Other agents on the computer follow, then **Add more agents** for everything else.

**Set up** opens one agent and walks you through numbered steps. Only one agent is open at a time.

1. **Install**: Installs the official CLI with the vendor's own installer. **Show command** shows what runs. Skipped when the CLI is already installed.
2. **Sign in**: Press **Open** to open the vendor's sign-in page in a new tab. Nothing opens until you press it.
3. **Paste the code**: When the page shows a code, paste it and press **Finish**. On the same computer the page finishes the sign-in by itself, so there is no third step.

Codex on another device shows a code instead: copy it, then enter it on the page that **Open** shows. **Other ways to sign in** lists other methods, such as an API key, and a terminal. **Cancel** stops the agent's install or sign-in.

- **Set up all**: Installs every agent that is not ready at the same time, then opens them one by one. When one is ready, the next one opens.
- **Older servers**: When the computer cannot install or sign in for you, the step opens a terminal with the command typed in.
- **Outdated or other agents**: **Update** or selecting the agent opens its page in **Settings → Providers**. **Browse** opens the ACP Registry.
- **Desktop CLI**: Click **Add to PATH** if the `t3` command isn't yet on your shell `PATH`.
- **From a chat**: When an agent is not installed or not signed in, its banner offers **Set up**, which opens this page with that agent's setup started.

<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
On the desktop app, when the folder of the `vibecodinger` command is not on your `PATH`,
**Add to PATH** adds one line to your shell's startup file.

The setup terminal uses the home directory and environment configured for the
provider instance. Sensitive values remain redacted in Settings and
terminal metadata while the terminal process can use them.

**Start** waits for one ready agent. Select **Start without an agent** to finish
without one. Checked projects are still imported.
=======
Projects and the phone open once one agent is ready. Click **Start** then, or **Start without an agent** to enter the app immediately.
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97

## Phone

Select **Set up** to scan the QR code for iOS or Android, then sign in to T3 Connect on both devices. If T3 Connect is unavailable or disabled by policy, pair with a code from **Settings → Sharing & access**.

## Projects and conversation import

T3 Code scans directories used by Claude Code, Codex, and Pi (turn on Pi under **Add more agents** to include Pi sessions).

- Git repositories active in the last 30 days with at least three conversations are pre-selected (excluding already-added projects). Use **Review all** to customize the selection.
- Your home directory, the system temporary directory, and `Downloads` are never offered on their own. Add one as a project first, for example `t3 project add ~`, and it appears in **Review all** with its conversations.
- Codex chats kept in its scratch folder count toward their Codex project.
- Conversations active in the last 30 days are imported so you can continue them in T3 Code.

### Import limits

Conversation import is best-effort:

- Keeps the first user prompt and the most recent visible user/assistant messages (up to 200 messages total), omitting tool activity and attachments.
- Skips malformed/empty sessions, files over 4 GiB, sessions over 32 MiB of kept text/metadata, or sessions with over 100,000 records.
- Each import pass reads up to 100 conversations and 4 GiB per project. Reopen the Welcome page and select the project in **Review all** to continue importing a larger batch; already-imported conversations are skipped.
