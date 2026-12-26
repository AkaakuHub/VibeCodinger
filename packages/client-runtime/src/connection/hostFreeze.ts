import type { ServerEventLoopStall } from "@vibecodinger/contracts/server";
import { mSource, msg, plural, part } from "gt-i18n";
import type { M } from "gt-i18n";

export interface HostFreezeNotice {
  readonly title: string;
  readonly description: string;
}

/**
 * Says why a host stopped answering, from the recent stall it reports on
 * connect. Web shows it as a toast, mobile in the environment's connection row.
 */
export function hostFreezeNotice(
  hostLabel: string,
  stall: ServerEventLoopStall | undefined,
  resolve: M = mSource,
): HostFreezeNotice | null {
  if (stall === undefined) return null;
  const { loadAverage, cpuCount } = stall;
  return {
    title: resolve(
      msg`${{ host: hostLabel }} froze for ${{ seconds: Math.round(stall.durationMs / 1000) }}s`,
    ),
    description:
      loadAverage !== undefined && loadAverage > cpuCount
        ? resolve(
            msg`Its CPU is overloaded (load ${{ load: Math.round(loadAverage) }} on ${plural(
              { cpuCount },
              {
                one: part`${{ cpuCount }} core`,
                other: part`${{ cpuCount }} cores`,
              },
            )}).`,
          )
<<<<<<< ff0b9d5d69a1dd6f0a183e235656c5c90ba284a4
        : resolve(msg("VibeCodinger on {host} was too busy to answer.", { host: hostLabel })),
=======
        : resolve(msg`T3 Code on ${{ host: hostLabel }} was too busy to answer.`),
>>>>>>> 30fe12319c6063c167de4e09b8649bb485defb9f
  };
}
