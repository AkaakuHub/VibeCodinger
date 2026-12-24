<<<<<<< 5c2f42a14bf3645f9d54d71f618c7dc06814b0b6
import {
  CustomModelSetting,
  makeProviderSettingsSchema,
  TrimmedString,
} from "@vibecodinger/contracts";
=======
import { TrimmedString } from "@vibecodinger/contracts/baseSchemas";
import { CustomModelSetting } from "@vibecodinger/contracts/model";
import { makeProviderSettingsSchema } from "@vibecodinger/contracts/settings";
>>>>>>> 8030d855512c154ff80e68972a14b33e5f99de97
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
