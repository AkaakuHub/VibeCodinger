import { assert, describe } from "@effect/vitest";

import { createOxlintRuleHarness } from "../test/utils.ts";

const rule = createOxlintRuleHarness("vibecodinger/require-registered-list-scroll", {
  filename: "fixture.tsx",
});

describe("vibecodinger/require-registered-list-scroll", () => {
  rule.invalid(
    "rejects a header-registered scroller in a modal with an inline header",
    `const el = <Modal><SafeAreaView><SheetHeader presentation="inline" /><ScreenScrollView /></SafeAreaView></Modal>;`,
  );

  rule.valid(
    "allows the shared sheet body in a modal",
    `const el = <Modal><SafeAreaView><FitSheet header={<SheetHeader presentation="inline" />}><ListSection /></FitSheet></SafeAreaView></Modal>;`,
  );

  rule.valid(
    "allows a header-registered scroller on a navigation screen",
    `const el = <ScreenScrollView />;`,
  );

  rule.valid(
    "allows a list that renders through a registered scroll view",
    `const el = <LegendList data={rows} renderScrollComponent={NativeScrollView} />;`,
  );

  rule.valid(
    "allows a keyboard-aware list with its scroll view component",
    `const el = <KeyboardAwareLegendList data={rows} ScrollViewComponent={FeedScrollView} />;`,
  );

  rule.invalid(
    "reports a list given the other list's scroll prop",
    `const el = <LegendList data={rows} ScrollViewComponent={NativeScrollView} />;`,
  );

  rule.invalid(
    "reports a list with the default scroll view",
    `const el = <AnimatedLegendList data={rows} renderItem={renderRow} />;`,
    (output) => {
      assert.match(output, /header-registered scroll view/);
    },
  );
});
