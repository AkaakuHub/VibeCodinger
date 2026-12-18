import type { ServerEventLoopStall } from "@vibecodinger/contracts";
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
<<<<<<< d25e59fda5d6f95c94e81777cf98523ae70466ce
        : resolve(msg("VibeCodinger on {host} was too busy to answer.", { host: hostLabel })),
=======
        : resolve(msg`T3 Code on ${{ host: hostLabel }} was too busy to answer.`),
>>>>>>> ed2e057c53face85ea08f87011c79c282a6c8ee8
  };
}
