import { assetImageCacheKey } from "@vibecodinger/client-runtime/state/asset-image-cache-key";
import type { AssetResource } from "@vibecodinger/contracts/assets";
import type { EnvironmentId } from "@vibecodinger/contracts/baseSchemas";
import type { ImageSource } from "expo-image";

<<<<<<< de91edde7ede5f9df7dcfe17f68b5f2654adc2fb
/**
 * Signed URLs change on each mint and reconnect, so a URL-keyed cache misses every time.
 * Content that cannot change caches under its identity, and host files under the revision the
 * server read. Anything else stays keyed by URL.
 */
export function assetImageCacheKey(
  environmentId: EnvironmentId,
  resource: AssetResource,
  fileRevision?: string,
): string | undefined {
  switch (resource._tag) {
    case "attachment":
      return `vc-attachment:${JSON.stringify([environmentId, resource.attachmentId])}`;
    case SOURCE_CONTROL_MEDIA_ASSET: {
      const media = sourceControlClients.mediaUrl(resource.url);
      return media?.immutable
        ? `vc-media:${JSON.stringify([environmentId, media.fetchUrl])}`
        : undefined;
    }
    case "media-file":
    case "workspace-file":
    case "draft-workspace-file":
      return fileRevision === undefined
        ? undefined
        : `vc-file:${JSON.stringify([
            environmentId,
            resource._tag === "draft-workspace-file" ? resource.cwd : resource.threadId,
            resource.path,
            fileRevision,
          ])}`;
    // A tool can replace the image at its index, and nothing cheap identifies its bytes.
    default:
      return undefined;
  }
}

=======
>>>>>>> 0c3858537a2c27ef51e2d471c9e8d55a8bd382dd
export function assetImageSource(
  environmentId: EnvironmentId,
  resource: AssetResource,
  uri: string,
  fileRevision?: string,
): ImageSource {
  const cacheKey = assetImageCacheKey(environmentId, resource, fileRevision);
  return cacheKey === undefined ? { uri } : { uri, cacheKey };
}
