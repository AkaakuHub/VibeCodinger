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
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
  ["git@github.com:ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["github.com:ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["gitlab.com:ExampleOrg/platform/t3code", "ExampleOrg/platform/t3code"],
  ["https://github.com/ExampleOrg/t3code.git", "ExampleOrg/t3code"],
  ["https://github.com/ExampleOrg/t3code.git?view=compact", "ExampleOrg/t3code"],
  ["https://github.com/ExampleOrg/t3code.git#section", "ExampleOrg/t3code"],
=======
  ["git@github.com:T3Tools/t3code.git", "T3Tools/t3code"],
  ["git@[2001:db8::1]:Team/Repo.git", "Team/Repo"],
  ["[git@2001:db8::1]:Team/Repo.git", "Team/Repo"],
  ["gitlab.com:T3Tools/platform/t3code", "T3Tools/platform/t3code"],
  ["https://github.com/T3Tools/t3code.git", "T3Tools/t3code"],
  ["https://dev.azure.com/Acme/My Project/_git/My Repo", "Acme/My Project/_git/My Repo"],
  ["ssh://git@git.example.test/Team Repos/My App.git", "Team Repos/My App"],
  ["ssh://git@git.example.test/team#1/spec#2026.git", "team#1/spec#2026"],
  ["git://git.example.test/team#1/spec#2026.git", "team#1/spec#2026"],
  ["git://git.example.test/Team%2fDocs%2F/Repo.git", "Team/Docs/Repo"],
  ["git@git.example.test:Team%2FDocs/Repo.git", "Team%2FDocs/Repo"],
  ["https://dev azure.com/Acme/Repo", null],
  ["https://dev.azure.com/Acme/My\tProject/_git/My Repo", null],
  ["https://dev.azure.com/Acme/ /My Repo", null],
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
  ["C:/repos/t3code", null],
  ["file:///tmp/T3Tools/t3code.git", null],
])("reads the repository path of %s", (remoteUrl, expected) => {
  assert.strictEqual(repositoryPathFromRemoteUrl(remoteUrl), expected);
});
