<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
import {
  MCP_APP_DOCUMENT_MESSAGE,
  MCP_APP_DOCUMENT_MESSAGE_KEY,
} from "@vibecodinger/shared/mcpApp";

const MAX_UNCONFIRMED_MESSAGES = 256;

interface DocumentLink {
  link: MessagePort | false | null;
  nextProbe: number;
  deliver: (data: unknown) => void;
  readonly unconfirmed: Map<number, unknown>;
}

// Kept per frame, not per host: a host that re-attaches to the same frame must not take the
// frame's next message for a first one.
const documentLinks = new WeakMap<HTMLIFrameElement, DocumentLink>();

/**
 * Ties the bridge to the frame's first document. A frame's window outlives its document, so the
 * bridge follows the port that document's bootstrap sends first.
 */
=======
import { MCP_APP_DOCUMENT_MESSAGE, MCP_APP_DOCUMENT_TIMEOUT_MS } from "@vibecodinger/shared/mcpApp";

const MAX_UNCONFIRMED_MESSAGES = 256;

>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
export function attachMcpAppDocumentLink(
  frame: HTMLIFrameElement,
  proof: string,
  deliver: (data: unknown) => void,
  onStop: (reason: "missing" | "navigated") => void,
) {
<<<<<<< 362b8e2b80d2f7c8ab585ae9b84259aff108c156
  let state = documentLinks.get(frame);
  if (state === undefined) {
    state = { link: null, nextProbe: 0, deliver, unconfirmed: new Map() };
    documentLinks.set(frame, state);
  }
  const current = state;
  current.deliver = deliver;
  if (current.link === false) onMissing();
  return {
    receive: (event: MessageEvent) => {
      if (event.source === null || event.source !== frame.contentWindow) return;
      if (current.link === null) {
        const port =
          event.data?.[MCP_APP_DOCUMENT_MESSAGE_KEY] === MCP_APP_DOCUMENT_MESSAGE
            ? (event.ports[0] ?? null)
            : null;
        if (port !== null) {
          current.link = port;
          port.onmessage = (reply: MessageEvent) => {
            const probe: unknown = reply.data?.alive;
            if (typeof probe !== "number" || !current.unconfirmed.has(probe)) return;
            const data = current.unconfirmed.get(probe);
            current.unconfirmed.delete(probe);
            current.deliver(data);
          };
          return;
        }
        current.link = false;
        onMissing();
        return;
      }
      if (current.link === false) return;
      // Only the first document can answer, so a reply proves it sent this message.
      if (current.unconfirmed.size >= MAX_UNCONFIRMED_MESSAGES) return;
      current.unconfirmed.set(current.nextProbe, event.data);
      // oxlint-disable-next-line unicorn/require-post-message-target-origin -- A MessagePort takes no target origin.
      current.link.postMessage({ alive: current.nextProbe });
      current.nextProbe += 1;
    },
    post: (message: unknown) => {
      if (current.link) current.link.postMessage({ message, origin: window.location.origin });
=======
  let port: MessagePort | undefined;
  let disposed = false;
  let loaded = false;
  let handshakeTimeout: ReturnType<typeof setTimeout> | undefined;
  let nextProbe = 0;
  const unconfirmed = new Map<number, unknown>();

  const dispose = () => {
    disposed = true;
    clearTimeout(handshakeTimeout);
    window.removeEventListener("message", receive);
    frame.removeEventListener("load", onLoad);
    if (port !== undefined) {
      port.onmessage = null;
      port.close();
      port = undefined;
    }
    unconfirmed.clear();
  };
  const stop = (reason: "missing" | "navigated") => {
    dispose();
    onStop(reason);
  };
  const receive = (event: MessageEvent) => {
    if (disposed || event.source === null || event.source !== frame.contentWindow) return;
    if (port === undefined) {
      const candidate = event.ports[0];
      if (
        event.data?.t3 !== MCP_APP_DOCUMENT_MESSAGE ||
        event.data?.proof !== proof ||
        event.ports.length !== 1 ||
        candidate === undefined
      ) {
        for (const transferred of event.ports) transferred.close();
        stop("missing");
        return;
      }
      clearTimeout(handshakeTimeout);
      port = candidate;
      port.onmessage = (reply: MessageEvent) => {
        if (disposed) return;
        if (reply.data?.closed === true) {
          stop("navigated");
          return;
        }
        const probe: unknown = reply.data?.alive;
        if (typeof probe !== "number" || !unconfirmed.has(probe)) return;
        const data = unconfirmed.get(probe);
        unconfirmed.delete(probe);
        deliver(data);
      };
      return;
    }
    if (unconfirmed.size >= MAX_UNCONFIRMED_MESSAGES) return;
    unconfirmed.set(nextProbe, event.data);
    port.postMessage({ alive: nextProbe++ });
  };
  const onLoad = () => {
    if (loaded) {
      stop(port === undefined ? "missing" : "navigated");
    } else if (port === undefined) {
      // The bootstrap message and iframe load can arrive in either order.
      handshakeTimeout = setTimeout(() => stop("missing"), MCP_APP_DOCUMENT_TIMEOUT_MS);
    }
    loaded = true;
  };

  window.addEventListener("message", receive);
  frame.addEventListener("load", onLoad);
  return {
    dispose,
    post: (message: unknown) => {
      port?.postMessage({ message, origin: window.location.origin });
>>>>>>> cd1098ebf540f21be958ccfa29019622c84ff8e0
    },
  };
}
