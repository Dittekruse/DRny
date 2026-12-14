
import { useState, useEffect } from "react";
import { tvCategories, tvChannels, tvData } from "./TVData";
import "./TV.css";

// ======================================================
// DRTV – KANALLOGOER
// ======================================================

const channelImages = {
  Gensyn: "/images/gensyn.png",
  DR1: "/images/dr1.svg",
  DR2: "/images/dr2.svg",
  P3: "/images/p3.svg",
  Ramasjang: "/images/ramasjang.svg",
  Ultra: "/images/ultra.svg",
};

// ======================================================
// DRTV – HOVEDKOMPONENT
// ======================================================

export default function TV({
  activeSubcategory,
  openStory,
  savedStories,
  toggleSaved,
}) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    setSelectedCategory(null);
  }, [activeSubcategory]);

  const filteredContent = selectedCategory
    ? tvData.filter(
        (item) =>
          selectedCategory === "A-Å" ||
          item.category === selectedCategory ||
          item.channel === selectedCategory ||
          item.tags?.includes(selectedCategory)
      )
    : tvData;

  // ======================================================
  // KANALLOGO
  // ======================================================

  const ChannelLogo = ({ channel }) => {
    const image =
      channel.image || channelImages[channel.name];

    return (
      <div
        className="dtv-channel-image"
        style={{
          background: channel.color || "transparent",
        }}
      >
        {image ? (
          <img
            src={image}
            alt={channel.name}
          />
        ) : (
          <strong>{channel.name}</strong>
        )}
      </div>
    );
  };

  // ======================================================
  // KANALRÆKKE
  // ======================================================

  const ChannelRow = () => (
    <section className="dtv-section">
      <div className="dtv-channel-row">
        {tvChannels.map((channel) => (
          <button
            className="dtv-channel"
            key={channel.name}
            onClick={() =>
              setSelectedCategory(channel.name)
            }
          >
            <ChannelLogo channel={channel} />
            <strong>{channel.name}</strong>
          </button>
        ))}
      </div>
    </section>
  );

  // ======================================================
  // PROGRAMKORT
  // ======================================================

  const ProgramRow = ({ title, items }) => {
    if (!items.length) return null;

    return (
      <section className="dtv-section">
        <h2>{title} ›</h2>

        <div className="dtv-program-row">
          {items.map((item) => (
            <article className="dtv-program" key={item.id}>
              <div className="dtv-program-image">
                <button onClick={() => openStory(item)}>
                  <img src={item.image} alt={item.title} />
                </button>

                <button
                  className="dtv-save"
                  onClick={() => toggleSaved(item.id)}
                  aria-label="Gem program"
                >
                  {savedStories.includes(item.id) ? "♥" : "+"}
                </button>
              </div>

              <button
                className="dtv-program-title"
                onClick={() => openStory(item)}
              >
                {item.title}
              </button>

              <p>{item.category?.toUpperCase()}</p>
            </article>
          ))}
        </div>
      </section>
    );
  };

  // ======================================================
  // KATEGORI- OG KANALVISNING
  // ======================================================

  if (selectedCategory) {
    return (
      <div className="dtv-page">
        <section className="dtv-section">
          <button
            className="dtv-back"
            onClick={() => setSelectedCategory(null)}
          >
            ← Tilbage
          </button>

          <h1>{selectedCategory}</h1>

          {filteredContent.length ? (
            <ProgramRow
              title={selectedCategory}
              items={filteredContent}
            />
          ) : (
            <p>Der er endnu ikke demoindhold i denne kategori.</p>
          )}
        </section>
      </div>
    );
  }

  // ======================================================
  // KATEGORIER MED ORIGINALE ILLUSTRATIONER
  // ======================================================

  if (activeSubcategory === "Kategorier") {
    return (
      <div className="dtv-page">

        <ChannelRow />

        <section className="dtv-section">
          <h1>Kategorier</h1>

          <div className="dtv-category-grid">
            {tvCategories.map((category) => (
              <button
                className="dtv-category"
                key={category.name}
                onClick={() =>
                  setSelectedCategory(category.name)
                }
              >
                <div className="dtv-category-image">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                    />
                  ) : (
                    <span>{category.name}</span>
                  )}
                </div>

                <strong>{category.name}</strong>
              </button>
            ))}
          </div>
        </section>

        <ProgramRow
          title="MEST SETE LIGE NU"
          items={tvData}
        />

        <ProgramRow
          title="NETOP TILFØJET"
          items={[...tvData].reverse()}
        />
      </div>
    );
  }

  // ======================================================
  // LIVE OG TV-GUIDE
  // ======================================================

  if (
    activeSubcategory === "Live" ||
    activeSubcategory === "TV-guide"
  ) {
    return (
      <div className="dtv-page">
        <section className="dtv-section">
          <h1>{activeSubcategory}</h1>

          {tvChannels
            .filter((channel) =>
              ["DR1", "DR2", "Ramasjang"].includes(
                channel.name
              )
            )
            .map((channel) => (
              <div
                className="dtv-live-channel"
                key={channel.name}
              >
                <ChannelLogo channel={channel} />

                <strong>{channel.name}</strong>

                <button onClick={() => openStory({id: `live-${channel.name}`, title: channel.name, section: "TV", type: "DRTV", category: "Live", image: channel.image, description: "Direkte TV – simuleret visning"})}>Se live</button>
              </div>
            ))}
        </section>
      </div>
    );
  }

  // ======================================================
  // BØRN OG ULTRA
  // ======================================================

  if (
    activeSubcategory === "Børn" ||
    activeSubcategory === "Ultra"
  ) {
    return (
      <div className="dtv-page">
        <section className="dtv-section">
          <h1>{activeSubcategory}</h1>

          <div className="dtv-channel-row">
            {tvChannels
              .filter((channel) =>
                ["Minisjang", "Ramasjang", "Ultra"].includes(
                  channel.name
                )
              )
              .map((channel) => (
                <button className="dtv-channel" key={channel.name} onClick={() => setSelectedCategory(channel.name)}>
                  <ChannelLogo channel={channel} />
                  <strong>{channel.name}</strong>
                </button>
              ))}
          </div>
        </section>
      </div>
    );
  }

  // ======================================================
  // DRTV – FORSIDE
  // ======================================================

  return (
    <div className="dtv-page">

      {tvData[0] && (
        <section className="dtv-hero">
          <img src={tvData[0].image} alt="" />

          <div className="dtv-hero-overlay">
            <span>{tvData[0].category?.toUpperCase()}</span>
            <h1>{tvData[0].title}</h1>
            <p>{tvData[0].description}</p>

            <button onClick={() => openStory(tvData[0])}>
              ▶ Se mere
            </button>
          </div>
        </section>
      )}

      <ChannelRow />

      <ProgramRow
        title="MEST SETE LIGE NU"
        items={tvData}
      />

      <ProgramRow
        title="GENSYN"
        items={tvData.filter(
          (item) =>
            item.channel === "Gensyn" ||
            item.tags?.includes("Gensyn")
        )}
      />

      <ProgramRow
        title="DOKUMENTARER"
        items={tvData.filter((item) =>
          item.tags?.includes("Dokumentar")
        )}
      />

      <ProgramRow
        title="SPORT"
        items={tvData.filter((item) =>
          item.tags?.includes("Sport")
        )}
      />

      <ProgramRow
        title="NETOP TILFØJET"
        items={[...tvData].reverse()}
      />
    </div>
  );
}
