import type { ServerEventLoopStall } from "@vibecodinger/contracts";
import { mFallback, msg, plural, part } from "gt-i18n";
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
  resolve: M = mFallback,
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
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
        : resolve(msg("VibeCodinger on {host} was too busy to answer.", { host: hostLabel })),
=======
        : resolve(msg`T3 Code on ${{ host: hostLabel }} was too busy to answer.`),
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
  };
}
