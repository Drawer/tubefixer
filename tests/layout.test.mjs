// Runs the built page script against a stand-in for YouTube's grid element.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import vm from "node:vm";

const script = await readFile("build/inject/inject_script.js", "utf8");

const defaults = {
  dynamicVideoPerRow: false,
  videoPerRow: 6,
  postPerRow: 3,
  shelfItemPerRow: 10,
  channelPageVideoPerRow: 4,
  channelPageShelfItemPerRow: 8,
};

async function load(overrides, shelves = []) {
  let settings = { ...defaults, ...overrides };
  const window = new EventTarget();
  const send = () =>
    window.dispatchEvent(
      new CustomEvent("sendRowFixerData", {
        detail: JSON.stringify({ data: settings }),
      })
    );
  // the real bridge reads the storage first, so it answers asynchronously
  window.addEventListener("getRowFixerData", () => setImmediate(send));

  // the grid as YouTube ships it
  const proto = {
    calcElementsPerRow: () => "youtube",
    refreshGridLayout() {
      return [this.elementsPerRow, this.postsPerRow, this.slimItemsPerRow];
    },
  };

  vm.runInNewContext(script, {
    window,
    CustomEvent,
    Event,
    document: {
      querySelector: () => ({}),
      querySelectorAll: (selector) =>
      selector.includes("[is-shorts]") ? shelves : [],
    },
    MutationObserver: class {
      observe() {}
      disconnect() {}
      takeRecords() {}
    },
    ytZara: {
      ytProtoAsync: async (name) =>
        name === "ytd-rich-grid-renderer" ? proto : {},
    },
  });
  await new Promise((resolve) => setTimeout(resolve, 10));

  const grid = (isChannelPage, clientWidth) =>
    Object.assign(Object.create(proto), {
      isChannelPage,
      hostElement: { clientWidth },
    });
  // copied out of the script's own realm, so it compares as a normal array
  const refresh = (page, width = 1600) => [
    ...grid(page === "channel", width).refreshGridLayout(),
  ];
  const change = (next) => {
    settings = { ...settings, ...next };
    send();
  };

  return { refresh, change, grid };
}

test("home and channel pages each use their own settings", async () => {
  const { refresh } = await load();
  assert.deepEqual(refresh("home"), [6, 3, 10]);
  assert.deepEqual(refresh("channel"), [4, 3, 8]);
});

test("visiting a channel page does not change the home page", async () => {
  const { refresh } = await load();
  refresh("channel");
  assert.deepEqual(refresh("home"), [6, 3, 10]);
});

test("auto-adjust uses fewer videos on a narrow window", async () => {
  const { refresh } = await load({ dynamicVideoPerRow: true });
  assert.deepEqual(refresh("home", 600), [2, 2, 3]);
  assert.deepEqual(refresh("home", 700), [3, 3, 4]);
  assert.deepEqual(refresh("home", 900), [4, 4, 5]);
  assert.deepEqual(refresh("home", 1600), [6, 3, 10]);
  assert.deepEqual(refresh("channel", 1600), [4, 3, 8]);
});

test("a changed setting applies to the next refresh", async () => {
  const { refresh, change } = await load();
  change({ videoPerRow: 8 });
  assert.deepEqual(refresh("home"), [8, 3, 10]);
});

test("section sizes follow the settings on a wide window only", async () => {
  const { refresh, grid } = await load({ dynamicVideoPerRow: true });
  refresh("home", 1600);
  assert.equal(grid(false, 1600).calcElementsPerRow(194), 10);
  assert.equal(grid(false, 1600).calcElementsPerRow(360), 6);
  refresh("home", 600);
  assert.equal(grid(false, 600).calcElementsPerRow(310), 2);
  assert.equal(grid(false, 600).calcElementsPerRow(360), "youtube");
});

test("the Shorts shelf shows the chosen number of Shorts", async () => {
  const style = {};
  const shelf = {
    elementsPerRow: 6,
    closest: () => ({ isChannelPage: false }),
    style: { setProperty: (name, value) => (style[name] = value) },
  };
  const { change } = await load({}, [shelf]);
  assert.equal(shelf.elementsPerRow, 10);

  change({ shelfItemPerRow: 4 });
  assert.equal(shelf.elementsPerRow, 4);
  assert.equal(style["--ytd-rich-grid-items-per-row"], 4);
});
