import { describe, expect, it } from "vite-plus/test";

import { isLegalDocumentUrl, LEGAL_URL } from "./legal-document-url";

describe("isLegalDocumentUrl", () => {
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
  it("allows the fork document with an anchor", () => {
    expect(isLegalDocumentUrl(`${LEGAL_URL}#vibecodinger-privacy-information`)).toBe(true);
  });

  it.each(["https://example.com/legal", "javascript:alert(1)"])(
=======
  it.each(["https://example.com/legal"])(
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
    "rejects a URL outside the legal-document allowlist: %s",
    (url) => {
      expect(isLegalDocumentUrl(url)).toBe(false);
    },
  );
});
