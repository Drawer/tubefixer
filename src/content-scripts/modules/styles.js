// The CSS behind each setting. A function returns the style sheet for the
// current value, or false when that setting needs none.
import {
  KeyChannelPageWideLayout,
  KeyDisplayFullTitle,
  KeyFixSuggestedVideos,
  KeyHideChannelProfile,
  KeyHideShort,
  KeyPostPerRow,
  KeyShelfItemPerRow,
  KeySidebarWidth,
  KeyVideoPerRow,
} from "../../data/storage-key";

const styles = {
  [KeyHideChannelProfile]: (on) =>
    on && `
    .channel-avatar.ytd-ghost-grid-renderer,
    #home-page-skeleton .channel-avatar {
        display: none !important;
    }
    .ytLockupMetadataViewModelStandard .ytLockupMetadataViewModelAvatar,
    .yt-lockup-metadata-view-model--standard .yt-lockup-metadata-view-model__avatar,
    .yt-lockup-metadata-view-model-wiz--standard .yt-lockup-metadata-view-model-wiz__avatar,
    #avatar-container.ytd-rich-grid-media,
    ytd-rich-grid-media a#avatar-link {
        display: none !important;
    }
  `,
  [KeyHideShort]: (on) =>
    on && `
    /* ---- Home Feed ---- */
    [page-subtype='home'] ytd-rich-section-renderer:has(a[href^="/shorts/"]) {
      display: none;
    }

    /* ---- Watch Feed ---- */
    ytd-watch-grid ytd-rich-shelf-renderer[is-shorts],
    ytd-watch-flexy ytd-rich-shelf-renderer[is-shorts],
    ytd-watch-flexy ytd-reel-shelf-renderer {
      display: none;
    }

    /* ---- Subscription Feed ---- */
    [page-subtype="subscriptions"] ytd-item-section-renderer:has(a[href^="/shorts/"]),
    [page-subtype="subscriptions"] ytd-rich-section-renderer:has(a[href^="/shorts/"]),
    [page-subtype="subscriptions"] ytd-grid-video-renderer:has(a[href^="/shorts/"]),
    [page-subtype="subscriptions"] ytd-rich-item-renderer:has(a[href^="/shorts/"]) {
      display: none;
    }

    /* ---- Hashtag Feed ---- */
    [page-subtype="hashtag-landing-page"] ytd-rich-item-renderer:has(a[href^="/shorts/"]) {
      display: none;
    }

    /* ---- Channel Feed ---- */
    /* [page-subtype="channels"] ytd-rich-grid-renderer:has(a[href^="/shorts/"]) */
    [page-subtype="channels"] ytd-item-section-renderer:has(a[href^="/shorts/"]) {
      display: none;
    }

    /*  ---- Search Feed ---- */
    ytd-search ytd-reel-shelf-renderer:has(a[href^="/shorts/"]),
    ytd-search ytd-video-renderer:has(a[href^="/shorts/"]) {
      display: none;
    }
  `,
  [KeyDisplayFullTitle]: (on) =>
    on && `
    .ytLockupMetadataViewModelStandard.ytLockupMetadataViewModelRichGridLegacyTypography .ytLockupMetadataViewModelTitle,
    .yt-lockup-metadata-view-model--standard.yt-lockup-metadata-view-model--rich-grid-legacy-typography .yt-lockup-metadata-view-model__title,
    ytd-grid-video-renderer #video-title.yt-simple-endpoint.ytd-grid-video-renderer,
    ytd-rich-grid-media[mini-mode] #video-title.yt-simple-endpoint.ytd-grid-video-renderer,
    ytd-grid-video-renderer #video-title.ytd-rich-grid-media,
    ytd-rich-grid-media[mini-mode] #video-title.ytd-rich-grid-media,
    .yt-lockup-metadata-view-model-wiz--standard.yt-lockup-metadata-view-model-wiz--rich-grid-legacy-typography .yt-lockup-metadata-view-model-wiz__title {
      max-height: unset;
      -webkit-line-clamp: unset;
    }
    #video-title.ytd-compact-video-renderer,
    #video-title.ytd-rich-grid-media,
    #video-title.ytd-video-renderer,
    #video-title.ytd-rich-grid-slim-media,
    #video-title.ytd-grid-playlist-renderer,
    #video-title.ytd-reel-item-renderer {
      max-height: unset;
      -webkit-line-clamp: unset;
    }
  `,
  [KeyFixSuggestedVideos]: (on, settings) =>
    on && `
    /* YouTube lets the sidebar grow with the window; cap it at the chosen width */
    ytd-watch-flexy[is-two-columns_] #secondary.ytd-watch-flexy {
      max-width: ${settings[KeySidebarWidth]}px !important;
    }
    ytd-watch-next-secondary-results-renderer .ytLockupViewModelContentImage {
      width: 168px !important;
    }
    ytd-watch-next-secondary-results-renderer .ytLockupMetadataViewModelMoveLockupOverflowMenuToBottomRight {
      min-height: unset !important;
    }
    ytd-watch-next-secondary-results-renderer .ytLockupMetadataViewModelMenuButton.ytLockupMetadataViewModelBottomRight {
      top: -6px !important;
      right: -10px !important;
      bottom: unset !important;
      opacity: 1 !important;
      transition: none !important;
    }
  `,
  [KeyChannelPageWideLayout]: (on) =>
    on && `
    [page-subtype="channels"] ytd-two-column-browse-results-renderer:has(ytd-rich-grid-renderer:not([is-shorts-grid])) {
      max-width: 100% !important;
      width: 100% !important;
    }
    [page-subtype="channels"] ytd-two-column-browse-results-renderer:has(ytd-rich-grid-renderer:not([is-shorts-grid])) #primary.ytd-two-column-browse-results-renderer {
      padding-inline: 20px;
    }
  `,
  [KeyVideoPerRow]: (videoPerRow) =>
    `
  #home-page-skeleton .rich-grid-media-skeleton,
  #home-page-skeleton .rich-shelf-videos .rich-grid-media-skeleton.mini-mode,
  #home-page-skeleton #home-container-media .rich-grid-media-skeleton.mini-mode {
    min-width: calc(100% / ${videoPerRow} - 1.6rem) !important;
    max-width: calc(100% / ${videoPerRow} - 1.6rem) !important;
  }
  `,
  [KeyShelfItemPerRow]: (amount) =>
    `
    [page-subtype="subscriptions"] ytd-rich-shelf-renderer[is-shorts] ytd-rich-item-renderer[is-slim-media],
    [page-subtype="home"] ytd-rich-shelf-renderer[is-shorts] ytd-rich-item-renderer[is-slim-media] {
      width: calc(100%/${amount} - var(--ytd-rich-grid-item-margin) - 0.01px) !important;
    }
    [page-subtype="subscriptions"] ytd-rich-shelf-renderer[is-shorts] ytd-rich-item-renderer[is-slim-media],
    [page-subtype="home"] ytd-rich-shelf-renderer[is-shorts] ytd-rich-item-renderer[is-slim-media]:nth-child(-n + ${amount}) {
      display: block !important;
    }
  `,
  [KeyPostPerRow]: () =>
    `
    ytd-rich-item-renderer[is-post] {
        width: calc(100%/var(--ytd-rich-grid-posts-per-row) - var(--ytd-rich-grid-item-margin) - 0.01px) !important;
    }
  `,
};

// adds, replaces or removes the style sheet of every setting
export const applyStyles = (settings) => {
  for (const [key, getCss] of Object.entries(styles)) {
    document.getElementById(key)?.remove();

    const css = getCss(settings[key], settings);
    if (!css) continue;

    const style = document.createElement("style");
    style.id = key;
    style.className = "RFYT";
    style.textContent = css;
    document.documentElement.append(style);
  }
};
