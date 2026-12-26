<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
import {
  CustomModelSetting,
  makeProviderSettingsSchema,
  TrimmedString,
} from "@vibecodinger/contracts";
=======
import { TrimmedString } from "@vibecodinger/contracts/baseSchemas";
import { CustomModelSetting } from "@vibecodinger/contracts/model";
import { makeProviderSettingsSchema } from "@vibecodinger/contracts/settings";
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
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
