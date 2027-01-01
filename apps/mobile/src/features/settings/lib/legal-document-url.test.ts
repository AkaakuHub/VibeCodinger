import { describe, expect, it } from "vite-plus/test";

import { isLegalDocumentUrl, LEGAL_URL } from "./legal-document-url";

describe("isLegalDocumentUrl", () => {
<<<<<<< 30c43f0d5ceb2a922f3966d9fab3c3096adcdb04
  it("allows the fork document with an anchor", () => {
    expect(isLegalDocumentUrl(`${LEGAL_URL}#vibecodinger-privacy-information`)).toBe(true);
  });

  it.each(["https://example.com/legal", "javascript:alert(1)"])(
=======
  it.each(["https://example.com/legal"])(
>>>>>>> 370ed0569235dc64cd3c9d60233288812d705f1b
    "rejects a URL outside the legal-document allowlist: %s",
    (url) => {
      expect(isLegalDocumentUrl(url)).toBe(false);
    },
  );
});
