// Agent shells carry real provider credentials (CLIProxy sets ANTHROPIC_AUTH_TOKEN and
// ANTHROPIC_BASE_URL) and the agent's own T3 state. Tests that read the ambient environment
// then pass or fail by who runs them. Tests that need one of these variables set it
// themselves. Set VIBECODINGER_TEST_KEEP_PROVIDER_ENV=1 to keep them, for example for a live run.
const PROVIDER_ENV_PREFIXES = ["ANTHROPIC_", "CLAUDE_", "CODEX_", "OPENAI_", "VIBECODINGER_"];

const KEPT_ENV = new Set([
<<<<<<< b5d04bcff6d3b31aa36998a8958684de465f5e81
  // CI sets these so the transfer budget integration test writes its report for the job summary.
  "VIBECODINGER_TRANSFER_BUDGET_REPORT_PATH",
  "VIBECODINGER_TRANSFER_BUDGET_RESULT_PATH",
  "VIBECODINGER_TRANSFER_BUDGET_SCENARIOS_PATH",
=======
  // CI sets these so the transfer budget and wire benchmark tests write reports for the job summary.
  "T3CODE_TRANSFER_BUDGET_REPORT_PATH",
  "T3CODE_TRANSFER_BUDGET_RESULT_PATH",
  "T3CODE_TRANSFER_BUDGET_SCENARIOS_PATH",
  "T3CODE_WIRE_BENCHMARK_REPORT_PATH",
  "T3CODE_WIRE_BENCHMARK_RESULT_PATH",
  "T3CODE_CLIENT_WIRE_BENCHMARK_REPORT_PATH",
  "T3CODE_CLIENT_WIRE_BENCHMARK_RESULT_PATH",
>>>>>>> 1650d32f03ac6130eab9c3ec5ef2b2736e7cf412
  // Opt-in: points the HtmlRender tests at a headless browser, which they skip without.
  "VIBECODINGER_TEST_HEADLESS_SHELL",
]);

if (process.env.VIBECODINGER_TEST_KEEP_PROVIDER_ENV !== "1") {
  for (const key of Object.keys(process.env)) {
    if (KEPT_ENV.has(key)) continue;
    if (PROVIDER_ENV_PREFIXES.some((prefix) => key.startsWith(prefix))) {
      delete process.env[key];
    }
  }
}
