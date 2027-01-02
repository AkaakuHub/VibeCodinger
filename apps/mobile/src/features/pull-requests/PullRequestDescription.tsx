import { mediaReferenceFileName } from "@vibecodinger/client-runtime/media-reference";
import { splitPullRequestBody } from "@vibecodinger/client-runtime/pull-request-markdown";
import {
  PullRequestImageAttachment,
  PullRequestMedia,
  PullRequestMediaContext,
} from "./PullRequestMedia";
import { PullRequestSectionHeading } from "./PullRequestSectionHeading";
import { T, useGT, useMessages } from "gt-react-native";
import { useContext, useMemo, useState, type ComponentProps, type ReactNode } from "react";
import { Platform, ScrollView, View } from "react-native";
import { PullRequestBodyToggle } from "./PullRequestBodyToggle";
import { pullRequestImageSource, resolvePullRequestMediaUrl } from "./pullRequestMediaSource";
import { markdownReferenceDefinitions, parseMarkdownDocument } from "../../lib/markdownDocument";
import { AppText as Text } from "../../components/ui/AppText";
import { useAppearancePreferences } from "../settings/appearance/AppearancePreferencesProvider";
import type { FilePreviewItem } from "../../components/ui/FilePreviewModal";
import { isBotBadgeImage } from "./botBadgeImages";
import { ChangeRequestContext, PullRequestMarkdown } from "./PullRequestMarkdown";
import { pullRequestDescriptionContent } from "./pullRequestDescriptionContent";

const COLLAPSED_HEIGHT = 240;

export function PullRequestDescription(props: {
  readonly markdown: string;
  /** Clips a long description behind "Show more"; absent, it is always shown in full. */
  readonly collapse?: {
    readonly expanded: boolean;
    readonly onExpandedChange: (expanded: boolean) => void;
    readonly onCollapse: () => void;
  };
  readonly footer?: ReactNode;
  readonly onTaskListChange?: ComponentProps<typeof PullRequestMarkdown>["onTaskListChange"];
}) {
  const { collapse } = props;
  const expanded = collapse?.expanded ?? true;
  const gt = useGT();
  const messages = useMessages();
  const [bodyHeight, setBodyHeight] = useState<number>();
  const mediaContext = useContext(PullRequestMediaContext);
  const changeRequest = useContext(ChangeRequestContext);
  const { themeVariables: colors } = useAppearancePreferences();
  const fadeColor = colors[Platform.OS === "android" ? "--color-sheet-solid" : "--color-screen"];
  const content = useMemo(() => {
    const document = parseMarkdownDocument(props.markdown);
    const resolveUrl = (url: string) => resolvePullRequestMediaUrl(url, changeRequest);
    const content = pullRequestDescriptionContent(
      document,
      splitPullRequestBody(
        props.markdown,
        markdownReferenceDefinitions,
        resolveUrl,
        mediaContext?.host,
      ),
      messages,
      resolveUrl,
    );
    return {
      ...content,
      attachments: content.attachments.filter((attachment) => !isBotBadgeImage(attachment.uri)),
    };
  }, [props.markdown, messages, changeRequest, mediaContext?.host]);
  const gallery: FilePreviewItem[] = content.attachments
    .filter((attachment) => attachment.kind === "image")
    .map((attachment) => {
      return {
        ...pullRequestImageSource(attachment.uri, mediaContext),
        name: mediaReferenceFileName({ kind: "url", url: attachment.uri }) || gt`Image`,
      };
    });
  const hasBody = props.markdown.trim() !== "";
  const canCollapse = bodyHeight !== undefined && bodyHeight > COLLAPSED_HEIGHT;
  const showReactions = expanded || !hasBody || (bodyHeight !== undefined && !canCollapse);
  return (
    <View className="gap-5">
      <View className="gap-3">
        <PullRequestSectionHeading>
          <T>Description</T>
        </PullRequestSectionHeading>
        {hasBody ? (
          <View className="overflow-hidden">
            <View
              style={{
                height: !expanded && canCollapse ? COLLAPSED_HEIGHT : (bodyHeight ?? 0),
                overflow: "hidden",
              }}
            >
              <View
                style={{ position: "absolute", top: 0, left: 0, right: 0 }}
                onLayout={(event) => setBodyHeight(event.nativeEvent.layout.height)}
              >
                <PullRequestMarkdown
                  markdown={props.markdown}
                  onTaskListChange={props.onTaskListChange}
                />
              </View>
            </View>
<<<<<<< f5654742a1f8d8ffaa19add8b539d84ca415475b
            {collapsed ? (
              <View
                pointerEvents="none"
                style={[StyleSheet.absoluteFill, { top: undefined, height: 80, zIndex: 1 }]}
              >
                <Svg width="100%" height={80}>
                  <Defs>
                    <LinearGradient
                      id="description-fade"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="80"
                      gradientUnits="userSpaceOnUse"
                    >
                      <Stop offset="0" stopColor={fadeColor} stopOpacity={0} />
                      <Stop offset="0.5" stopColor={fadeColor} stopOpacity={0.94} />
                      <Stop offset="0.72" stopColor={fadeColor} stopOpacity={1} />
                      <Stop offset="1" stopColor={fadeColor} stopOpacity={1} />
                    </LinearGradient>
                  </Defs>
                  <Rect width="100%" height="100%" fill="url(#description-fade)" />
                </Svg>
                <View
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 44,
                    backgroundColor: fadeColor,
                  }}
                />
              </View>
            ) : null}
            {collapse !== undefined && canCollapse ? (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                accessibilityLabel={
                  expanded ? gt("Collapse description") : gt("Expand description")
                }
                onPress={() => {
                  if (expanded) collapse.onCollapse();
                  collapse.onExpandedChange(!expanded);
                }}
                style={
                  collapsed
                    ? { position: "absolute", bottom: 2, left: 0, right: 0, height: 44, zIndex: 2 }
                    : undefined
                }
                className="min-h-11 flex-row items-center justify-center gap-1 py-2 active:opacity-70"
              >
                <Text className="text-xs font-vc-medium text-foreground">
                  {expanded ? gt("Show less") : gt("Show more")}
                </Text>
                <SymbolView
                  name={expanded ? "chevron.up" : "chevron.down"}
                  size={10}
                  tintColorClassName="accent-foreground"
                />
              </Pressable>
            ) : null}
=======
>>>>>>> 7fd2eee897f0b42544169cbcd08cb6ac2aa29a6c
          </View>
        ) : (
          <Text className="text-sm text-foreground-muted">
            <T>No description provided.</T>
          </Text>
        )}
        {showReactions ? props.footer : null}
        {hasBody && collapse && canCollapse ? (
          <PullRequestBodyToggle
            expanded={expanded}
            fadeColor={fadeColor}
            accessibilityLabel={expanded ? gt`Collapse description` : gt`Expand description`}
            onPress={() => {
              if (expanded) collapse.onCollapse();
              collapse.onExpandedChange(!expanded);
            }}
          />
        ) : null}
      </View>
      {content.attachments.length ? (
        <View className="gap-3">
          <PullRequestSectionHeading>
            <T>Attachments</T>
          </PullRequestSectionHeading>
          <ScrollView
            horizontal
            keyboardShouldPersistTaps="always"
            scrollsToTop={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12 }}
          >
            {content.attachments.map((attachment) =>
              attachment.kind !== "image" ? (
                <PullRequestMedia
                  key={attachment.uri}
                  url={attachment.uri}
                  kind={attachment.kind}
                  caption={attachment.caption}
                  compact
                />
              ) : (
                <PullRequestImageAttachment
                  key={attachment.uri}
                  url={attachment.uri}
                  caption={attachment.caption}
                  source={
                    gallery[
                      content.attachments
                        .filter((item) => item.kind === "image")
                        .indexOf(attachment)
                    ]!
                  }
                  gallery={gallery}
                />
              ),
            )}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
}
