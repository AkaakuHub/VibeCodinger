export const THREAD_DETAILS_DEFAULTS = {
  environment: true,
  openIn: true,
  scripts: true,
  branch: true,
  gitActions: true,
  changes: true,
  servers: true,
  automations: true,
  lineage: true,
  sideChats: true,
  usage: false,
  context: false,
} as const;

export type ThreadDetailsItemId = keyof typeof THREAD_DETAILS_DEFAULTS;
