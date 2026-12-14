
import { useState, useEffect } from "react";
import {
  nyhederCategories,
  nyhederData,
} from "./NyhederData";
import "./Nyheder.css";

// ======================================================
// DR NYHEDER – HOVEDKOMPONENT
// ======================================================

export default function Nyheder({
  activeSubcategory,
  openStory,
  savedStories,
  toggleSaved,
}) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [videoCategory, setVideoCategory] = useState("Opdag");

  useEffect(() => {
    setSelectedCategory(null);
  }, [activeSubcategory]);

  // ======================================================
  // NYHEDSKORT
  // ======================================================

  const NewsCard = ({ item }) => (
    <article className="dnews-card">
      <button
        className="dnews-card-main"
        onClick={() => openStory(item)}
      >
        {item.image && <img src={item.image} alt="" />}

        <span className="dnews-category-label">
          {item.category}
        </span>

        <h2>{item.title}</h2>
        <p>{item.description}</p>
      </button>

      <button
        className="dnews-save"
        onClick={() => toggleSaved(item.id)}
      >
        {savedStories.includes(item.id) ? "♥ Gemt" : "♡ Gem"}
      </button>
    </article>
  );

  // ======================================================
  // NYHEDSSEKTIONER MED ORIGINALE IKONER
  // ======================================================

  const CategoryGrid = () => (
    <section className="dnews-section">
      <h2>Sektioner</h2>

      <div className="dnews-category-grid">
        {nyhederCategories.map((category) => (
          <button
            key={category.name}
            className="dnews-category"
            onClick={() => setSelectedCategory(category.name)}
          >
            <div className="dnews-category-icon">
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
  );

  // ======================================================
  // KATEGORIVISNING
  // ======================================================

  if (selectedCategory) {
    const items = nyhederData.filter(
      (item) => item.category === selectedCategory
    );

    return (
      <div className="dnews-page">
        <section className="dnews-section">
          <button
            className="dnews-back"
            onClick={() => setSelectedCategory(null)}
          >
            ← Alle sektioner
          </button>

          <h1>{selectedCategory}</h1>

          <div className="dnews-grid">
            {items.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>

          {!items.length && (
            <p>Der er endnu ikke demoindhold i denne sektion.</p>
          )}
        </section>
      </div>
    );
  }

  // ======================================================
  // SENESTE NYT
  // ======================================================

  if (activeSubcategory === "Seneste nyt") {
    return (
      <div className="dnews-page">
        <section className="dnews-section">
          <h1>Seneste nyt</h1>

          {nyhederData.map((item) => (
            <button
              className="dnews-latest-item"
              key={item.id}
              onClick={() => openStory(item)}
            >
              <span>{item.category}</span>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </button>
          ))}
        </section>
      </div>
    );
  }

  // ======================================================
  // VIDEO
  // ======================================================

  if (activeSubcategory === "Video") {
    return (
      <div className="dnews-page">
        <section className="dnews-section">
          <h1>Video</h1>

          <div className="dnews-video-navigation">
            {["TVA Live", "Opdag", "Nyheder", "Sport"].map(
              (category) => (
                <button
                  key={category}
                  className={
                    videoCategory === category ? "active" : ""
                  }
                  onClick={() => setVideoCategory(category)}
                >
                  {category}
                </button>
              )
            )}
          </div>

          {videoCategory === "TVA Live" ? (
            <button onClick={() => openStory({id: "tva-live", title: "TVA Live", section: "TV", type: "DRTV", category: "Nyheder", description: "Simuleret nyhedsudsendelse"})}>Se TVA Live</button>
          ) : (
            <div className="dnews-grid">
              {nyhederData
                .filter(
                  (item) =>
                    videoCategory !== "Sport" ||
                    item.category === "Sport"
                )
                .map((item) => (
                  <NewsCard key={item.id} item={item} />
                ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // ======================================================
  // MENU
  // ======================================================

  if (activeSubcategory === "Menu") {
    return (
      <div className="dnews-page">
        <CategoryGrid />
      </div>
    );
  }

  // ======================================================
  // NYHEDSFORSIDE
  // ======================================================

  return (
    <div className="dnews-page">
      <div className="dnews-breaking">
        <strong>● Seneste nyt</strong>
        <span>Følg dagens vigtigste historier</span>
      </div>

      <section className="dnews-section">
        {nyhederData[0] && (
          <NewsCard item={nyhederData[0]} />
        )}

        <div className="dnews-grid">
          {nyhederData.slice(1).map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <CategoryGrid />
    </div>
  );
}
