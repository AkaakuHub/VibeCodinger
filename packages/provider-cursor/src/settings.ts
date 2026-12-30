<<<<<<< 93ff8754f21bb1e2d638ec8ccc1f2c8fe3ce54b6
import {
  CustomModelSetting,
  makeProviderSettingsSchema,
  TrimmedString,
} from "@vibecodinger/contracts";
=======
import { TrimmedString } from "@vibecodinger/contracts/baseSchemas";
import { CustomModelSetting } from "@vibecodinger/contracts/model";
import { makeProviderSettingsSchema } from "@vibecodinger/contracts/settings";
>>>>>>> 95849f8e75e776197dc760a16f614c43a1c45472
import * as Effect from "effect/Effect";
import * as Schema from "effect/Schema";

export const CursorSettings = makeProviderSettingsSchema(
  {
    enabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
    // Preserve V1 CLI fields when V2's SDK rewrites shared settings.
    binaryPath: Schema.optionalKey(TrimmedString).pipe(
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
    apiEndpoint: Schema.optionalKey(TrimmedString).pipe(
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
    customModels: Schema.Array(CustomModelSetting).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
  },
  {
    order: [],
  },
);
export type CursorSettings = typeof CursorSettings.Type;
