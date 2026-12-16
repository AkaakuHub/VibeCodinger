import hermesLogo from "./logos/hermes.png";
import openClawLogo from "./logos/openclaw.png";
<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f
import { msg } from "gt-react";

=======
import pokeLogo from "./logos/poke.png";
import { mSource, msg } from "gt-react";

import type { MessageResolver } from "~/i18n/messages";

/** How the Connect step hands T3 Code's MCP URL to an app. Every `link` is https. */
export type McpAppHandoff =
  /** Opens the app's add form with T3 Code filled in. */
  | { readonly kind: "open"; readonly link: (mcpUrl: string) => string }
  /** Copies the URL, then opens the page it goes on. */
  | { readonly kind: "copy-url"; readonly link: string }
  /** Copies a message for the app's chat, then opens the app. */
  | {
      readonly kind: "copy-message";
      readonly link: string;
      /**
       * Opens the installed app first, given the message; `link` is the fallback. The desktop
       * app opens only the link shapes `isAppLaunchUrl` in ElectronShell accepts.
       */
      readonly appLink?: (message: string) => string;
      readonly message: (mcpUrl: string) => string;
    }
  /** Commands to run where the app runs. */
  | { readonly kind: "commands"; readonly commands: (mcpUrl: string) => readonly string[] };

>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621
export interface McpApp {
  readonly id: string;
  readonly name: string;
  readonly logo: string;
  readonly commands: (url: string) => readonly string[];
  readonly steps: readonly string[];
  readonly note?: string;
  readonly docs: string;
}

export const MCP_APPS: readonly McpApp[] = [
  {
    id: "openclaw",
    name: "OpenClaw",
    logo: openClawLogo,
    commands: (url) => [
      // Its MCP commands refuse to write while the Gateway runs.
      "openclaw gateway stop",
      `openclaw mcp add vibecodinger --url '${url}' --transport streamable-http --auth oauth`,
      "openclaw mcp login vibecodinger",
      "openclaw gateway start",
    ],
    steps: [
      msg("Open the Control UI, then + and Plugins, and choose Add MCP server."),
      msg("Paste the URL, and choose Streamable HTTP and OAuth."),
      msg("Select Sign in for it under Settings → MCP."),
    ],
    docs: "https://docs.openclaw.ai/tools/mcp",
  },
  {
    id: "hermes-agent",
    name: "Hermes Agent",
    logo: hermesLogo,
    commands: (url) => [
      // `add` signs in on its first connection (30 s by default, too short to get a code);
      // `login` would clear that sign-in and need a second code.
      `hermes mcp add vibecodinger --url '${url}' --auth oauth --connect-timeout 315`,
    ],
    steps: [
      msg(
        "Add vibecodinger under mcp_servers in ~/.hermes/config.yaml, with the URL and auth: oauth.",
      ),
      msg("Run hermes mcp login vibecodinger."),
    ],
    note: msg("On a remote host, paste the final URL back when asked."),
    docs: "https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp",
  },
];

export const OTHER_MCP_APP_STEPS = [msg("Add a remote MCP server with OAuth.")] as const;
<<<<<<< 09dc36dd0d9fdfd58710bdec78f5fed3dc16c54f
=======

/**
 * The primary button for `app`: its label, the https page it opens, and what it copies first.
 * Null for apps set up with commands. It never copies the approval code.
 */
export function mcpHandoffAction(app: McpApp, mcpUrl: string, resolve: MessageResolver = mSource) {
  const { handoff } = app;
  switch (handoff.kind) {
    case "open":
      return {
        label: resolve(msg`Open in ${{ app: app.name }}`),
        link: handoff.link(mcpUrl),
        appLink: null,
        copy: null,
      };
    case "copy-url":
      return {
        label: resolve(msg`Copy URL and open ${{ app: app.name }}`),
        link: handoff.link,
        appLink: null,
        copy: { text: mcpUrl, title: resolve(msg("URL copied")) },
      };
    case "copy-message": {
      const message = handoff.message(mcpUrl);
      return {
        label: resolve(msg`Copy message and open ${{ app: app.name }}`),
        link: handoff.link,
        appLink: handoff.appLink?.(message) ?? null,
        copy: { text: message, title: resolve(msg("Message copied")) },
      };
    }
    case "commands":
      return null;
  }
}
>>>>>>> c409a0bc60ecda6435d5c6ff2ed6d142391d6621
