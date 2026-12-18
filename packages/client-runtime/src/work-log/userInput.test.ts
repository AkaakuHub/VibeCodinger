import { describe, expect, it } from "vite-plus/test";

import { getQuestionAnswerText } from "@vibecodinger/shared/questionAnswers";

<<<<<<< d25e59fda5d6f95c94e81777cf98523ae70466ce
// Shape the web client submits for an answer holding a review-comment chip.
const answerWithReviewComment = [
  "See my note: [Review comment: notes.md L2; ref=review-comment_c1]",
  "",
  '<vc_context version="1">',
  '<context kind="review-comment" id="review-comment_c1">',
  "file: notes.md",
  "range: L2 (2-2)",
  "comment:",
  "  Rename this",
  "diff:",
  "  +line changed",
  "</context>",
  "</vc_context>",
].join("\n");
=======
import { getQuestionAnswerHistory } from "./userInput.js";
>>>>>>> ed2e057c53face85ea08f87011c79c282a6c8ee8

// agy's ask_question submits 1-based option values that differ from the labels shown.
const numberedQuestion = {
  id: "q1",
  header: "Question 1",
  question: "What should happen next?",
  options: [
    { label: "Add focused tests", description: "Add focused tests", value: "1" },
    { label: "Refactor the module", description: "Refactor the module", value: "2" },
  ],
};

<<<<<<< d25e59fda5d6f95c94e81777cf98523ae70466ce
    expect(history).toBe("See my note: [Review comment: notes.md L2]");
    expect(preview).toContain("See my note:");
    expect(preview).not.toContain("<vc_context");

    const typedXml =
      'Use this XML literally: <vc_context version="1"><context kind="review-comment" id="example">keep me</context></vc_context>';
    expect(getQuestionAnswerText(typedXml)).toBe(typedXml);
=======
describe("answers to questions whose option values differ from their labels", () => {
  it("shows the picked option labels, not the submitted values", () => {
    expect(getQuestionAnswerText("1", numberedQuestion)).toBe("Add focused tests");
    expect(getQuestionAnswerText(["1", "2"], numberedQuestion)).toBe(
      "Add focused tests, Refactor the module",
    );
    expect(
      getQuestionAnswerHistory(
        {
          requestId: "request-1",
          answers: { q1: "1" },
          attachmentsByQuestionId: {},
          questionTextById: { q1: "What should happen next?" },
        },
        [numberedQuestion],
      ).preview,
    ).toBe("Add focused tests");
>>>>>>> ed2e057c53face85ea08f87011c79c282a6c8ee8
  });
});
