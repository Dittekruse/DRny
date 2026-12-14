
import { useState, useEffect } from "react";
import {
  lydCategories,
  radioChannels,
  lydData,
} from "./LydData";
import "./Lyd.css";

// ======================================================
// DR LYD – HOVEDKOMPONENT
// ======================================================

export default function Lyd({
  activeSubcategory,
  openStory,
  savedStories,
  toggleSaved,
}) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setSelectedCategory(null);
    setQuery("");
  }, [activeSubcategory]);

  const filteredContent = lydData.filter((item) => {
    const matchesCategory =
      !selectedCategory ||
      item.category === selectedCategory;

    const matchesSearch =
      `${item.title} ${item.description} ${item.category}`
        .toLowerCase()
        .includes(query.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // ======================================================
  // PODCASTRÆKKER
  // ======================================================

  const PodcastRow = ({ title, items }) => (
    <section className="dlyd-section">
      <h2>{title} ›</h2>

      <div className="dlyd-podcast-row">
        {items.map((item) => (
          <article className="dlyd-podcast" key={item.id}>
            <button onClick={() => openStory(item)}>
              <img src={item.image} alt={item.title} />
              <strong>{item.title}</strong>
              <span>{item.category}</span>
            </button>

            <button
              className="dlyd-save"
              onClick={() => toggleSaved(item.id)}
            >
              {savedStories.includes(item.id)
                ? "♥ Gemt"
                : "+ Gem"}
            </button>
          </article>
        ))}
      </div>
    </section>
  );

  // ======================================================
  // TOPLISTE – MEST LYTTede PODCASTS
  // ======================================================

  const TopList = ({ items }) => (
    <section className="dlyd-section">
      <h2>Trending - mest lyttede lige nu</h2>

      <div className="dlyd-trending-grid">
        {items.map((item, index) => (
          <button
            className="dlyd-toplist-item"
            key={item.id}
            onClick={() => openStory(item)}
          >
            <img src={item.image} alt={item.title} />

            <span className="dlyd-ranking">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div>
              <small>{item.category}</small>
              <strong>{item.title}</strong>
            </div>
          </button>
        ))}
      </div>
    </section>
  );

  // ======================================================
  // UDFORSK – PODCASTKATEGORIER MED IKONER
  // ======================================================

  if (activeSubcategory === "Udforsk") {
    return (
      <div className="dlyd-page">
        <section className="dlyd-section">
          <h1>Udforsk</h1>

          <input
            className="dlyd-search"
            placeholder="Søg i DR LYD"
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
          />

          <div className="dlyd-category-grid">
            {lydCategories.map((category) => (
              <button
                key={category.name}
                className={`dlyd-category ${
                  selectedCategory === category.name
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category.name
                      ? null
                      : category.name
                  )
                }
              >
                {category.image && (
                  <img
                    src={category.image}
                    alt=""
                  />
                )}

                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        {selectedCategory || query ? (
          <section className="dlyd-section">
            <h2>{selectedCategory || "Søgeresultater"}</h2>

            {filteredContent.length ? (
              <PodcastRow
                title="Podcasts"
                items={filteredContent}
              />
            ) : (
              <p>Intet demoindhold fundet.</p>
            )}
          </section>
        ) : (
          <>
            <TopList items={lydData.filter(item => item.rank != null)} />

            <PodcastRow
              title="Nyt og aktuelt"
              items={lydData}
            />
          </>
        )}
      </div>
    );
  }

  // ======================================================
  // LIVE – RADIOKANALER MED LOGOER
  // ======================================================

  if (activeSubcategory === "Live") {
    return (
      <div className="dlyd-page">
        <section className="dlyd-section">
          <h1>Live</h1>
          <h2>Radiokanaler</h2>

          <div className="dlyd-radio-grid">
            {radioChannels.map((channel) => {
              const name =
                typeof channel === "string"
                  ? channel
                  : channel.name;

              const image =
                typeof channel === "string"
                  ? `/images/${channel
                      .toLowerCase()
                      .split(" ")[0]}.svg`
                  : channel.image;

              return (
                <button className="dlyd-radio-channel" key={name} onClick={() => openStory({id: `radio-${name}`, title: name, section: "Lyd", type: "DR LYD", category: "Radio", image, description: "Direkte radio – simuleret afspilning"})}>
                  {image && (
                    <img src={image} alt={name} />
                  )}

                  <strong>{name}</strong>
                  <span>▶</span>
                </button>
              );
            })}
          </div>

          <h2>Radioguide</h2>

          <p>Programoversigten er ikke tilgængelig i prototypen.</p>
        </section>
      </div>
    );
  }

  // ======================================================
  // DIN LYD
  // ======================================================

  if (activeSubcategory === "Din lyd") {
    const savedPodcasts = lydData.filter((item) =>
      savedStories.includes(item.id)
    );

    return (
      <div className="dlyd-page">
        <section className="dlyd-section">
          <h1>Din lyd</h1>
          <h2>Gemte podcasts</h2>

          {savedPodcasts.length ? (
            <PodcastRow
              title="Din samling"
              items={savedPodcasts}
            />
          ) : (
            <p>Du har endnu ikke gemt nogen podcasts.</p>
          )}
        </section>
      </div>
    );
  }

  // ======================================================
  // DR LYD – HJEM
  // ======================================================

  return (
    <div className="dlyd-page">
      <section className="dlyd-section">
        <h1>Godt at se dig</h1>
      </section>

      <PodcastRow
        title="Anbefalet til dig"
        items={lydData}
      />

      <TopList items={lydData.filter(item => item.rank != null)} />

      <PodcastRow
        title="Nyheder og aktualitet"
        items={lydData.filter(
          (item) => item.category === "Nyheder"
        )}
      />

      <PodcastRow
        title="Gå på opdagelse"
        items={[...lydData].reverse()}
      />
    </div>
  );
}
