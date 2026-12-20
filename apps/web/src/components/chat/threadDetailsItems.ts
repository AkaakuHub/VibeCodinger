import { THREAD_DETAILS_DEFAULTS } from "@vibecodinger/shared/threadDetailsItems";
import type { ClientSettings } from "@vibecodinger/contracts";
import { msg } from "gt-react";

// Ids are stored in client settings, so never rename one.
export const THREAD_DETAILS_ITEMS = [
  {
    id: "environment",
    label: msg("Environment and worktree"),
    defaultVisible: THREAD_DETAILS_DEFAULTS.environment,
  },
  { id: "openIn", label: msg("Open in editor"), defaultVisible: THREAD_DETAILS_DEFAULTS.openIn },
  { id: "scripts", label: msg("Project scripts"), defaultVisible: THREAD_DETAILS_DEFAULTS.scripts },
  {
    id: "branch",
    label: msg("Branch and pull request"),
    defaultVisible: THREAD_DETAILS_DEFAULTS.branch,
  },
  {
    id: "gitActions",
    label: msg("Git actions"),
    defaultVisible: THREAD_DETAILS_DEFAULTS.gitActions,
  },
  {
    id: "changes",
    label: msg("Changes", { $context: "thread details item: version control changes" }),
    defaultVisible: THREAD_DETAILS_DEFAULTS.changes,
  },
  {
    id: "servers",
    label: msg("Servers", { $context: "thread details item: running dev servers" }),
    defaultVisible: THREAD_DETAILS_DEFAULTS.servers,
  },
  {
    id: "automations",
    label: msg("Automations"),
    defaultVisible: THREAD_DETAILS_DEFAULTS.automations,
  },
  {
    id: "lineage",
    label: msg("Lineage", { $context: "thread details item: parent and child agents" }),
    defaultVisible: THREAD_DETAILS_DEFAULTS.lineage,
  },
  { id: "sideChats", label: msg("Side chats"), defaultVisible: THREAD_DETAILS_DEFAULTS.sideChats },
  { id: "usage", label: msg("Usage limits"), defaultVisible: THREAD_DETAILS_DEFAULTS.usage },
  { id: "context", label: msg("Context window"), defaultVisible: THREAD_DETAILS_DEFAULTS.context },
] as const;

export type ThreadDetailsItemId = (typeof THREAD_DETAILS_ITEMS)[number]["id"];
export type ThreadDetailsVisibility = Readonly<Record<ThreadDetailsItemId, boolean>>;

type ThreadDetailsItem = (typeof THREAD_DETAILS_ITEMS)[number];
type ThreadDetailsItemSettings = Pick<
  ClientSettings,
  "threadDetailsItems" | "threadDetailsUsageEnabled"
>;

// People who turned on the retired Labs toggle keep Usage and Context until they change them here.
function defaultVisible(item: ThreadDetailsItem, settings: ThreadDetailsItemSettings) {
  return item.id === "usage" || item.id === "context"
    ? settings.threadDetailsUsageEnabled
    : item.defaultVisible;
}

export function resolveThreadDetailsVisibility(
  settings: ThreadDetailsItemSettings,
): ThreadDetailsVisibility {
  return Object.fromEntries(
    THREAD_DETAILS_ITEMS.map((item) => [
      item.id,
      settings.threadDetailsItems[item.id] ?? defaultVisible(item, settings),
    ]),
  ) as Record<ThreadDetailsItemId, boolean>;
}

/** Stores only choices that differ from the default, so a later default change reaches everyone else. */
export function setThreadDetailsItem(
  settings: ThreadDetailsItemSettings,
  item: ThreadDetailsItem,
  visible: boolean,
): ClientSettings["threadDetailsItems"] {
  const { [item.id]: _previous, ...rest } = settings.threadDetailsItems;
  return visible === defaultVisible(item, settings) ? rest : { ...rest, [item.id]: visible };
}

export function isDefaultThreadDetailsVisibility(visibility: ThreadDetailsVisibility) {
  return THREAD_DETAILS_ITEMS.every((item) => visibility[item.id] === item.defaultVisible);
}

/** Also clears the retired Labs flag, so Usage and Context return to off. */
export const RESET_THREAD_DETAILS_ITEMS = {
  threadDetailsItems: {},
  threadDetailsUsageEnabled: false,
} satisfies Partial<ClientSettings>;
