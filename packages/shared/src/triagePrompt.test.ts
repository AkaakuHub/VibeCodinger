import { describe, expect, it } from "vite-plus/test";

import { serializeComposerFileLink } from "./composerTrigger.ts";
import { isTriagePrompt, replaceTriagePlaybookLink } from "./triagePrompt.ts";

const appPrompt = (playbookPath: string) =>
  `Read ${serializeComposerFileLink(playbookPath)} and follow it. `;

const MACHINE_A = "/Users/a/.vibecodinger/triage/1/triage-playbook.md";
const MACHINE_B = "/home/b/.vibecodinger/triage/2/triage-playbook.md";

describe("replaceTriagePlaybookLink", () => {
  it("replaces only the playbook link and keeps the text the user typed", () => {
    const other = serializeComposerFileLink("/Users/a/notes (old)/log.md");
    const prompt = `Before. ${appPrompt(MACHINE_A)}The app crashes, see ${other} (twice).`;

    expect(replaceTriagePlaybookLink(prompt, appPrompt(MACHINE_B))).toBe(
      `Before. ${appPrompt(MACHINE_B)}The app crashes, see ${other} (twice).`,
    );
  });

  it.each([
    ["spaces", "/Users/a b/My Data/triage-playbook.md"],
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
    ["parentheses", "/Users/a/vibecodinger (dev)/triage-playbook.md"],
    ["hash and question mark", "/Users/a/#1/what?/triage-playbook.md"],
    ["a Windows path", "C:\\Users\\a b\\vibecodinger (dev)\\triage-playbook.md"],
=======
    ["a Windows path", "C:\\Users\\a b\\t3 (dev)\\triage-playbook.md"],
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
  ])("replaces a link whose path has %s", (_name, path) => {
    expect(replaceTriagePlaybookLink(`${appPrompt(path)}It is slow.`, appPrompt(MACHINE_B))).toBe(
      `${appPrompt(MACHINE_B)}It is slow.`,
    );
    expect(replaceTriagePlaybookLink(`${appPrompt(MACHINE_A)}It is slow.`, appPrompt(path))).toBe(
      `${appPrompt(path)}It is slow.`,
    );
  });

  it("returns the prompt unchanged when it has no playbook link", () => {
    const prompt = `The app crashes, see ${serializeComposerFileLink("/Users/a/log.md")} please.`;
    expect(isTriagePrompt(prompt)).toBe(false);
    expect(replaceTriagePlaybookLink(prompt, appPrompt(MACHINE_B))).toBe(prompt);
  });
});
