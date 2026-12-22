import SwitchControl from "../ui/SwitchControl";
import SliderControl from "../ui/SliderControl";
import {
  KeyChannelPageShelfItemPerRow,
  KeyChannelPageVideoPerRow,
  KeyChannelPageWideLayout,
  KeyDisplayFullTitle,
  KeyDynamicVideo,
  KeyFixSuggestedVideos,
  KeyHideChannelProfile,
  KeyHideShort,
  KeyPostPerRow,
  KeyShelfItemPerRow,
  KeySidebarWidth,
  KeyVideoPerRow,
} from "../../data/storage-key";

function Main() {
  return (
    <main>
      <section>
        <h2>Home page</h2>
        <div className="card">
          <SwitchControl
            label="Hide shorts"
            storageKey={KeyHideShort}
          />
          <SwitchControl
            label="Hide channel profile"
            storageKey={KeyHideChannelProfile}
          />
          <SwitchControl
            label="Show full video titles"
            storageKey={KeyDisplayFullTitle}
          />
          <SwitchControl
            label="Auto-adjust videos per row"
            description={"Automatically adjust video size on screen resize"}
            storageKey={KeyDynamicVideo}
          />
          <SliderControl
            label="Videos per row"
            storageKey={KeyVideoPerRow}
            maxValue={15}
          />
          <SliderControl
            label="Posts per row"
            storageKey={KeyPostPerRow}
            maxValue={6}
          />
          <SliderControl
            label="Shorts per row"
            storageKey={KeyShelfItemPerRow}
            maxValue={12}
            minValue={1}
          />
        </div>
      </section>
      <section>
        <h2>Watch page</h2>
        <div className="card">
          <SwitchControl
            label="Fix suggested videos layout"
            description={"Restore thumbnail size, menu position and width of the sidebar"}
            storageKey={KeyFixSuggestedVideos}
          />
          <SliderControl
            label="Max sidebar width (px)"
            storageKey={KeySidebarWidth}
            minValue={300}
            maxValue={700}
          />
        </div>
      </section>
      <section>
        <h2>Channel page</h2>
        <p className="hint">Applies to the Videos and Shorts tabs</p>
        <div className="card">
          <SwitchControl
            label="Wide layout"
            storageKey={KeyChannelPageWideLayout}
          />
          <SliderControl
            label="Videos per row"
            storageKey={KeyChannelPageVideoPerRow}
            maxValue={15}
          />
          <SliderControl
            label="Shorts per row"
            storageKey={KeyChannelPageShelfItemPerRow}
            maxValue={15}
          />
        </div>
      </section>
    </main>
  );
}

export default Main;
