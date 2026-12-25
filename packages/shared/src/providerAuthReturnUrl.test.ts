import { describe, expect, it } from "vite-plus/test";
import { providerAuthReturnUrl } from "./providerAuthReturnUrl.ts";

describe("provider auth return destinations", () => {
<<<<<<< fde60767314c4b29520e6ee96f6de6a61e572d7f
  it.each(["vibecodinger", "vibecodinger-dev"])(
    "returns to %s Welcome and the selected settings instance",
    (scheme) => {
      expect(providerAuthReturnUrl(`${scheme}://app/welcome?code=secret#agents:machine-id`)).toBe(
        `${scheme}://app/welcome#agents:machine-id`,
      );
      expect(
        providerAuthReturnUrl(`${scheme}://app/settings/providers?instanceId=work&code=secret`),
      ).toBe(`${scheme}://app/settings/providers?instanceId=work`);
    },
  );
=======
  it.each(["t3code"])("returns to %s Welcome and the selected settings instance", (scheme) => {
    expect(providerAuthReturnUrl(`${scheme}://app/welcome?code=secret#agents:machine-id`)).toBe(
      `${scheme}://app/welcome#agents:machine-id`,
    );
    expect(
      providerAuthReturnUrl(`${scheme}://app/settings/providers?instanceId=work&code=secret`),
    ).toBe(`${scheme}://app/settings/providers?instanceId=work`);
  });
>>>>>>> 4fa01feb82a1d5f04bd691137798d8ef2540cbf0
  it.each([
    "vibecodinger://attacker/welcome",
    "vibecodinger://app/welcome/../evil",
    "https://attacker.example/welcome",
    "https://app.t3.codes/welcome",
  ])("rejects %s", (url) => expect(providerAuthReturnUrl(url)).toBeUndefined());
});
