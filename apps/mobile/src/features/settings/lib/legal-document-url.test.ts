import { describe, expect, it } from "vite-plus/test";

import { isLegalDocumentUrl, LEGAL_URL } from "./legal-document-url";

describe("isLegalDocumentUrl", () => {
<<<<<<< 95e3981edc693843e3fac92331cc080d790782b0
  it("allows the fork document with an anchor", () => {
    expect(isLegalDocumentUrl(`${LEGAL_URL}#vibecodinger-privacy-information`)).toBe(true);
  });

  it.each(["https://example.com/legal", "javascript:alert(1)"])(
=======
  it.each(["https://example.com/legal"])(
>>>>>>> 06fb17ed625b37a9ca24bb4ce82c1fb32ad9da6d
    "rejects a URL outside the legal-document allowlist: %s",
    (url) => {
      expect(isLegalDocumentUrl(url)).toBe(false);
    },
  );
});
