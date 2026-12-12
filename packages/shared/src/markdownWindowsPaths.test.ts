import { expect, it } from "vite-plus/test";
import { unified } from "unified";
import remarkParse from "remark-parse";

import { remarkKeepWindowsPaths } from "./markdownWindowsPaths.ts";

it.each([[String.raw`C:\R&D folder\.t3\shot.png`, String.raw`C:\R&D folder\.t3\shot.png`]])(
  "preserves separators and decodes references once in %s",
  (authored, expected) => {
    const parser = unified().use(remarkParse).use(remarkKeepWindowsPaths);
    for (const prefix of ["", "!"]) {
      expect(parser.parse(`${prefix}[shot](<${authored}>)`)).toMatchObject({
        children: [{ children: [{ url: expected }] }],
      });
    }
    expect(parser.parse(`[shot]: <${authored}>`)).toMatchObject({
      children: [{ type: "definition", url: expected }],
    });
  },
);

<<<<<<< 63d1dee9e45638db9877fe552f11348195727cb8
it.each(plugins)("%s finds each escape's word after earlier escapes in the text", (_, plugin) => {
  const processor = unified().use(remarkParse).use(plugin);
  const markdown = String.raw`one\_two C:\a\_b \*x\* three\_four&#x20;D:\c\_d \*y\* *em*E:\e\_f \*z\*`;
  expect(processor.parse(markdown)).toMatchObject({
    children: [
      {
        type: "paragraph",
        children: [
          { type: "text", value: String.raw`one_two C:\a\_b *x* three_four D:\c\_d *y* ` },
          { type: "emphasis" },
          { type: "text", value: String.raw`E:\e\_f *z*` },
        ],
      },
    ],
  });
});

it.each([
  [
    String.raw`C:\R&D folder\.vibecodinger\shot.png`,
    String.raw`C:\R&D folder\.vibecodinger\shot.png`,
  ],
  [
    String.raw`C:\R&amp;D folder\.vibecodinger\shot.png`,
    String.raw`C:\R&D folder\.vibecodinger\shot.png`,
  ],
  [
    String.raw`C:\work\&stuff\.vibecodinger\shot.png`,
    String.raw`C:\work\&stuff\.vibecodinger\shot.png`,
  ],
  [
    String.raw`C:\work\&amp;lt;\.vibecodinger\shot.png`,
    String.raw`C:\work\&lt;\.vibecodinger\shot.png`,
  ],
])("preserves separators and decodes references once in %s", (authored, expected) => {
=======
it("decodes prose escapes after an escaped drive colon, as copied chat text writes them", () => {
>>>>>>> c4504b6e2426d7a08cc0ee2f666cee4f6763920e
  const parser = unified().use(remarkParse).use(remarkKeepWindowsPaths);
  expect(parser.parse(String.raw`C\:\proj\\\_\_init\_\_.py and C:\me\.t3\shot.png`)).toMatchObject({
    children: [{ children: [{ value: String.raw`C:\proj\__init__.py and C:\me\.t3\shot.png` }] }],
  });
});
