# Observability

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
The server writes logs to stdout and stores traces in a local NDJSON file. SSH-managed launches also write stdout to `~/.vibecodinger/ssh-launch/<state>/server.log`.

=======
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
## Local traces and event-loop stalls

Choose the server's state directory first. Local traces are always on. Stdout is ephemeral
except for SSH launches (`~/.t3/ssh-launch/<state>/server.log`).

<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
- Production / explicit `--home-dir` / `VIBECODINGER_HOME`: `<home>/userdata/logs/server.trace.ndjson`
- Linked worktree dev run: `<worktree>/.vibecodinger/userdata/logs/server.trace.ndjson`
- Non-worktree dev run: `~/.vibecodinger/dev/logs/server.trace.ndjson`
=======
| Server                      | State directory                        |
| --------------------------- | -------------------------------------- |
| Linked worktree             | `$PWD/.t3/userdata` from the repo root |
| Plain dev                   | `$HOME/.t3/dev`                        |
| Production or explicit home | `<home>/userdata`                      |
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

To summarize a linked worktree offline, even if the server is stalled, run

```sh
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
vibecodinger trace summary --since 30m --limit 40
# Set VIBECODINGER_TRACE_FILE=/path/to/server.trace.ndjson for dev or copied traces
```

Logs emitted inside an active span (`Effect.log*`) attach as span events.

Event-loop stalls (>2 s) write `server.eventLoop.stall` spans and append to `event-loop-stalls.ndjson` beside the trace file. SQLite spans carry `db.connection` (`writer`/`reader`) and `db.lock_wait_ms` (queue wait off the event loop—subtract it before blaming query speed). Metrics are kept in process.

- **Trace tuning:** `VIBECODINGER_TRACE_FILE`, `VIBECODINGER_TRACE_MAX_BYTES`, `VIBECODINGER_TRACE_MAX_FILES`, `VIBECODINGER_TRACE_MIN_LEVEL`, `VIBECODINGER_TRACE_TIMING_ENABLED`.
- **Instrumentation rules:** Trace operation boundaries via `Effect.fn("Service.operation")` (see [Effect services](../internals/02_effect-services.md)). Put high-cardinality IDs/paths on span attributes, never on metric labels.
=======
T3CODE_TRACE_FILE="$PWD/.t3/userdata/logs/server.trace.ndjson" t3 trace summary --since 30m --limit 40
```

- Stalls over two seconds produce `server.eventLoop.stall` spans and `event-loop-stalls.ndjson`
  beside the trace. For SQLite, check `db.connection` and subtract `db.lock_wait_ms` (queue time).
- At Info or above with timing enabled, local traces and Diagnostics sample about 1/256 of
  successful, event-free routine spans under 10 ms. This biases counts and averages for SQLite,
  routine workflow spans and `routineSpan` operations. Use `T3CODE_TRACE_MIN_LEVEL=Debug` for full
  traces. OTLP is unaffected.
- Metrics stay in-process without export. Active-span logs become span events unless
  `T3CODE_OTLP_LOGS_URL` exports them directly.

## Local OTLP stack (Grafana LGTM)

```sh
docker run --name lgtm -p 3000:3000 -p 4317:4317 -p 4318:4318 --rm -ti grafana/otel-lgtm
```

Open `http://localhost:3000` (`admin`/`admin`), export OTLP URLs in the shell, and restart the server from that same shell (packaged desktop apps launched from Finder/Dock/Start Menu do not inherit shell env vars):

```sh
export T3CODE_OTLP_TRACES_URL=http://localhost:4318/v1/traces
export T3CODE_OTLP_METRICS_URL=http://localhost:4318/v1/metrics
export T3CODE_OTLP_LOGS_URL=http://localhost:4318/v1/logs
export OTEL_RESOURCE_ATTRIBUTES=deployment.environment.name=development
vp run dev
```

[Endpoint precedence](../user/telemetry.md#export-diagnostics-to-your-own-opentelemetry-receiver)
matters when mixing exporters. T3 URLs take priority and use T3 headers. Standard endpoints
use OTEL headers. Distinguish installs with `OTEL_RESOURCE_ATTRIBUTES`. Service names are fixed.
`T3CODE_OTEL_SDK_DISABLED=true` stops server and desktop exports while local traces continue.
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c

## Heap snapshots

On macOS or Linux, choose the state directory above. For a linked worktree, verify the process
before sending anything. Never signal Electron or the launcher.

```sh
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
pid="$(jq .pid "${VIBECODINGER_HOME:-$HOME/.vibecodinger}/userdata/server-runtime.json")"
ps -p "$pid" -o command=   # verify it is the VibeCodinger server—never signal desktop or launcher
kill -USR2 "$pid"
=======
state="$PWD/.t3/userdata"
pid="$(jq -er '.pid' "$state/server-runtime.json")" && ps -p "$pid" -o command=
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
```

Only after confirming the target server, run `kill -USR2 "$pid"` **once**. This can pause it for
over a minute and needs roughly one heap's worth of free RAM. Avoid swapping hosts.

Open `$state/logs/server-<pid>-<timestamp>.heapsnapshot` in Chrome DevTools Memory. It contains
tokens, secrets and thread content. Never share publicly. Delete it when finished.
