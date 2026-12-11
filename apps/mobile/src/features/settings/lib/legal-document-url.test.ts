import { describe, expect, it } from "vite-plus/test";

import { isLegalDocumentUrl, LEGAL_URL } from "./legal-document-url";

describe("isLegalDocumentUrl", () => {
<<<<<<< 903619f3f9224c6ccd84333380cddcfcf8a6f670
  it("allows the fork document with an anchor", () => {
    expect(isLegalDocumentUrl(`${LEGAL_URL}#vibecodinger-privacy-information`)).toBe(true);
  });

  it.each(["https://example.com/legal", "javascript:alert(1)"])(
=======
  it.each(["https://example.com/legal"])(
>>>>>>> deae6464bd8b52fb54f927a4f28a6d49f151844c
    "rejects a URL outside the legal-document allowlist: %s",
    (url) => {
      expect(isLegalDocumentUrl(url)).toBe(false);
    },
  );
});
