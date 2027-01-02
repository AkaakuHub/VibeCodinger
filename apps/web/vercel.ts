import { matchers, routes, type Transform, type VercelConfig } from "@vercel/config/v1";

const routerHost = process.env.VIBECODINGER_WEB_ROUTER_HOST;
const HOSTED_WEB_CHANNEL_COOKIE = "vibecodinger_web_channel";
const latestOrigin = process.env.VIBECODINGER_WEB_LATEST_ORIGIN;
const nightlyOrigin = process.env.VIBECODINGER_WEB_NIGHTLY_ORIGIN;
const CLEAN_CHANNEL_QUERY_TRANSFORMS = [
  {
    type: "request.query",
    op: "delete",
    target: { key: "channel" },
  },
] satisfies Transform[];

function channelCookie(channel: "latest" | "nightly"): string {
  return [
    `${HOSTED_WEB_CHANNEL_COOKIE}=${channel}`,
    "Path=/",
    "Max-Age=31536000",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
  ].join("; ");
}

export const config: VercelConfig = {
  buildCommand:
    'vp run --filter @vibecodinger/web build && node ../../scripts/apply-web-brand-assets.ts --channel "${VITE_HOSTED_APP_CHANNEL:-latest}"',
  git: {
    deploymentEnabled: false,
  },
  // Vercel's cached node_modules is linked to the workspace's .pnpm-store.
  installCommand:
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
    "npm install -g vite-plus && vp install --ignore-scripts --filter '@vibecodinger/scripts...' --filter '@vibecodinger/web...'",
  routes:
    routerHost && latestOrigin && nightlyOrigin
      ? [
          {
            src: "/__vibecodinger/channel",
            has: [matchers.query("channel", "nightly")],
            transforms: CLEAN_CHANNEL_QUERY_TRANSFORMS,
            headers: {
              Location: "/",
              "Set-Cookie": channelCookie("nightly"),
            },
            status: 302,
          },
          {
            src: "/__vibecodinger/channel",
            transforms: CLEAN_CHANNEL_QUERY_TRANSFORMS,
            headers: {
              Location: "/",
              "Set-Cookie": channelCookie("latest"),
            },
            status: 302,
          },
          {
            src: "/(.*)",
            has: [matchers.host(routerHost), matchers.cookie(HOSTED_WEB_CHANNEL_COOKIE, "nightly")],
            dest: `${nightlyOrigin}/$1`,
          },
          {
            src: "/(.*)",
            has: [matchers.host(routerHost)],
            dest: `${latestOrigin}/$1`,
          },
        ]
      : [],
  rewrites: [routes.rewrite("/(.*)", "/index.html")],
=======
    "npm install -g vite-plus && vp exec -w -- env pnpm_config_store_dir=.pnpm-store vp install --ignore-scripts --filter '@vibecodinger/scripts...' --filter '@vibecodinger/web...'",
  routes: [
    {
      src: "/__t3code/channel",
      has: [matchers.query("channel", "nightly")],
      transforms: CLEAN_CHANNEL_QUERY_TRANSFORMS,
      headers: {
        Location: "/",
        "Set-Cookie": channelCookie("nightly"),
      },
      status: 302,
    },
    {
      src: "/__t3code/channel",
      transforms: CLEAN_CHANNEL_QUERY_TRANSFORMS,
      headers: {
        Location: "/",
        "Set-Cookie": channelCookie("latest"),
      },
      status: 302,
    },
    {
      src: "/(.*)",
      has: [matchers.host(ROUTER_HOST), matchers.cookie(HOSTED_WEB_CHANNEL_COOKIE, "nightly")],
      dest: `${NIGHTLY_ORIGIN}/$1`,
    },
    {
      src: "/(.*)",
      has: [matchers.host(ROUTER_HOST)],
      dest: `${LATEST_ORIGIN}/$1`,
    },
    // Build files have a hash or version in their path. "hit" skips missing files, which get index.html.
    { handle: "hit" },
    {
      src: "/assets/(.*)",
      headers: { "Cache-Control": "public, max-age=31536000, immutable" },
      continue: true,
    },
  ],
  rewrites: [
    // Apple fetches it without an extension; the .json file is served as application/json.
    routes.rewrite(
      "/.well-known/apple-app-site-association",
      "/.well-known/apple-app-site-association.json",
    ),
    routes.rewrite("/(.*)", "/index.html"),
  ],
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
};
