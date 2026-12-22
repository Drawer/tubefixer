// Runs in the page itself, to change how YouTube's video grid counts columns.
import { eventGetRowFixerData, eventSendRowFixerData } from "../../data/event";
import port from "../modules/utils/port";

// with "auto-adjust" on, windows up to this width get a fixed layout
const smallLayouts = [
  { maxWidth: 640, videos: 2, posts: 2, shorts: 3 },
  { maxWidth: 768, videos: 3, posts: 3, shorts: 4 },
  { maxWidth: 1000, videos: 4, posts: 4, shorts: 5 },
];

const toLayout = (videos, posts, shorts) => ({
  elementsPerRow: videos,
  postsPerRow: posts,
  slimItemsPerRow: shorts,
  gameCardsPerRow: shorts,
});

let settings; // as chosen in the popup, never changed here
let layout; // what the grid uses at the moment
let useYouTubeSections = true; // leave YouTube's own section sizes alone

const chosenLayout = (isChannelPage) =>
  isChannelPage
    ? toLayout(
        settings.channelPageVideoPerRow,
        settings.postPerRow,
        settings.channelPageShelfItemPerRow
      )
    : toLayout(
        settings.videoPerRow,
        settings.postPerRow,
        settings.shelfItemPerRow
      );

const updateLayout = (grid) => {
  if (!settings.dynamicVideoPerRow) {
    layout = chosenLayout(grid.isChannelPage);
    useYouTubeSections = false;
    return;
  }

  useYouTubeSections = true;
  const width = grid.hostElement.clientWidth;
  if (width <= 0) return; // hidden grid, keep the last layout

  const small = smallLayouts.find(({ maxWidth }) => width <= maxWidth);
  if (small) {
    layout = toLayout(small.videos, small.posts, small.shorts);
  } else {
    layout = chosenLayout(grid.isChannelPage);
    useYouTubeSections = false;
  }
};

// sets the CSS variables of the grids that are already on the page
const restyleGrids = () => {
  document.querySelectorAll("ytd-rich-grid-renderer").forEach((grid) => {
    const chosen = chosenLayout(grid.isChannelPage);
    const variables = {
      "items-per-row": chosen.elementsPerRow,
      "slim-items-per-row": chosen.slimItemsPerRow,
      ...(!grid.isChannelPage && {
        "mini-game-cards-per-row": chosen.elementsPerRow,
        "posts-per-row": chosen.postsPerRow,
        "game-cards-per-row": chosen.gameCardsPerRow,
      }),
    };
    for (const [name, value] of Object.entries(variables)) {
      grid.style.setProperty(`--ytd-rich-grid-${name}`, value);
    }
  });
};

// The Shorts shelf of the home and subscriptions page takes over the number of
// videos per row, so give it the number of Shorts instead.
const fixShortsShelves = () => {
  document
    .querySelectorAll("ytd-rich-shelf-renderer[is-shorts]")
    .forEach((shelf) => {
      const grid = shelf.closest("ytd-rich-grid-renderer");
      const { slimItemsPerRow } = useYouTubeSections
        ? layout
        : chosenLayout(grid?.isChannelPage);

      // the width of an item follows from this variable
      shelf.style.setProperty("--ytd-rich-grid-items-per-row", slimItemsPerRow);
      // and the number of items from this property
      const element = shelf.polymerController || shelf;
      if (element.elementsPerRow !== slimItemsPerRow) {
        element.elementsPerRow = slimItemsPerRow;
      }
    });
};

const isValid = (data) =>
  data &&
  [
    "videoPerRow",
    "postPerRow",
    "shelfItemPerRow",
    "channelPageVideoPerRow",
    "channelPageShelfItemPerRow",
  ].every((key) => data[key] > 0);

const settingsReady = new Promise((resolve) => {
  port.listen(eventSendRowFixerData, ({ detail }) => {
    const { data } = JSON.parse(detail);
    if (!isValid(data)) return;

    settings = data;
    layout = chosenLayout(false);
    restyleGrids();
    fixShortsShelves();
    // let YouTube recalculate its grid, so the change shows right away
    window.dispatchEvent(new Event("resize"));
    resolve();
  });
});

const requestSettings = () =>
  port.callEvent({ name: eventGetRowFixerData, detail: {} });

const waitForElement = (selector) =>
  new Promise((resolve) => {
    const observer = new MutationObserver(() => check());
    const check = () => {
      if (!document.querySelector(selector)) return;
      observer.disconnect();
      resolve();
    };
    observer.observe(document, { subtree: true, childList: true });
    check();
  });

const patchGrid = (proto) => {
  const patched = Symbol.for("youtube-row-fixer.rich-grid-patch");
  const {
    calcElementsPerRow,
    calcMaxSlimElementsPerRow,
    refreshGridLayout,
  } = proto;

  if (
    proto[patched] ||
    typeof calcElementsPerRow !== "function" ||
    typeof refreshGridLayout !== "function"
  ) {
    return;
  }
  Object.defineProperty(proto, patched, { value: true });

  // YouTube passes the width of an item: 194 is a Short, 310 "Breaking news"
  proto.calcElementsPerRow = function (itemWidth) {
    if (itemWidth === 194) return layout.slimItemsPerRow;
    if (!useYouTubeSections || itemWidth === 310) return layout.elementsPerRow;
    return calcElementsPerRow.apply(this, arguments);
  };

  if (typeof calcMaxSlimElementsPerRow === "function") {
    proto.calcMaxSlimElementsPerRow = function () {
      if (!useYouTubeSections) return layout.slimItemsPerRow;
      return calcMaxSlimElementsPerRow.apply(this, arguments);
    };
  }

  proto.refreshGridLayout = function () {
    updateLayout(this);
    const names = Object.keys(layout);

    // lock the values while YouTube computes, so it can't overwrite them
    for (const name of names) {
      Object.defineProperty(this, name, {
        get: () => layout[name],
        set() {},
        configurable: true,
        enumerable: true,
      });
    }

    try {
      return refreshGridLayout.apply(this, arguments);
    } finally {
      // back to normal properties
      for (const name of names) {
        delete this[name];
        this[name] = layout[name];
      }
    }
  };
};

const main = async () => {
  requestSettings();
  await waitForElement("ytd-page-manager");
  // ask again in case the bridge was not listening yet at document_start
  requestSettings();
  await settingsReady;

  // shelves are added while scrolling, and YouTube may reset their row size
  new MutationObserver(fixShortsShelves).observe(document, {
    subtree: true,
    childList: true,
    attributeFilter: ["elements-per-row"],
  });
  fixShortsShelves();

  ytZara.ytProtoAsync("ytd-rich-grid-renderer").then(patchGrid);
  ytZara.ytProtoAsync("ytd-rich-shelf-renderer").then((proto) => {
    proto.refreshGridLayoutNew = function () {};
  });
};

main();
