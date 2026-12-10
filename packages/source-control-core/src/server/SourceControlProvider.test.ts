import { assert, it } from "@effect/vitest";

import {
  repositoryPathFromRemoteUrl,
  transportSafeSourceControlErrorValue,
} from "./SourceControlProvider.ts";

it("removes URL credentials, query parameters, and fragments from error transport values", () => {
  assert.strictEqual(
    transportSafeSourceControlErrorValue(
      "https://user:secret@example.test/org/repo/pull/42?token=secret#discussion",
    ),
    "https://example.test/org/repo/pull/42",
  );
});

it.each([
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
  ["git@github.com:ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["github.com:ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["gitlab.com:ExampleOrg/platform/t3code", "ExampleOrg/platform/t3code"],
  ["https://github.com/ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["https://github.com/ExampleOrg/t3code.git?view=compact", "ExampleOrg/t3code"],
  ["https://github.com/ExampleOrg/t3code.git#section", "ExampleOrg/t3code"],
=======
  ["git@github.com:T3Tools/t3code.git", "T3Tools/t3code"],
  ["gitlab.com:T3Tools/platform/t3code", "T3Tools/platform/t3code"],
  ["https://github.com/T3Tools/t3code.git", "T3Tools/t3code"],
  ["https://dev.azure.com/Acme/My Project/_git/My Repo", "Acme/My Project/_git/My Repo"],
  ["ssh://git@git.example.test/Team Repos/My App.git", "Team Repos/My App"],
  ["https://dev azure.com/Acme/Repo", null],
  ["https://dev.azure.com/Acme/My\tProject/_git/My Repo", null],
  ["https://dev.azure.com/Acme/ /My Repo", null],
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
  ["C:/repos/t3code", null],
  ["file:///tmp/T3Tools/t3code.git", null],
])("reads the repository path of %s", (remoteUrl, expected) => {
  assert.strictEqual(repositoryPathFromRemoteUrl(remoteUrl), expected);
});
