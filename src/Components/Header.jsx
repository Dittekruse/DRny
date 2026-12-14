import { useState } from "react";
import Navigation, { SubNavigation } from "./Navigation";

// ======================================================
// DR – FÆLLES HEADER
// ======================================================

export default function Header({
  activeSection,
  activeSubcategory,
  changeSection,
  changeSubcategory,
  content,
  openStory,
  savedStories,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // ======================================================
  // SØGNING PÅ TVÆRS AF DR
  // ======================================================

  const searchResults = searchQuery.trim()
    ? content.filter((item) =>
        `${item.title} ${item.description} ${item.category} ${item.type}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase().trim())
      )
    : [];

  const navigate = (section, subcategory) => {
    changeSection(section);

    if (subcategory) {
      changeSubcategory(subcategory);
    }

    setMenuOpen(false);
    setSearchOpen(false);
  };

  // ======================================================
  // HEADER OG NAVIGATION
  // ======================================================

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="brand-logo"
          onClick={() => navigate("Til dig")}
          aria-label="DR forside"
        >
          <img src="/images/dr.png" alt="DR" />
        </button>

        <Navigation
          activeSection={activeSection}
          changeSection={navigate}
        />

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Søg"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setMenuOpen(false);
            }}
          >
            <svg viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          <button
            className="icon-button"
            aria-label="Menu"
            onClick={() => {
              setMenuOpen(!menuOpen);
              setSearchOpen(false);
            }}
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <SubNavigation
        activeSection={activeSection}
        activeSubcategory={activeSubcategory}
        changeSubcategory={changeSubcategory}
      />

      {/* ======================================================
          SØGEPANEL
      ====================================================== */}

      {searchOpen && (
        <div className="search-panel">
          <input
            type="search"
            placeholder="Søg i nyheder, TV og lyd..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            autoFocus
          />

          <button onClick={() => setSearchOpen(false)}>
            Luk
          </button>

          {searchQuery.trim() && (
            <div className="search-results">
              <h3>Søgeresultater ({searchResults.length})</h3>

              {searchResults.map((item) => (
                <button
                  key={item.id}
                  className="search-result"
                  onClick={() => {
                    openStory(item);
                    setSearchOpen(false);
                  }}
                >
                  <span>{item.type} · {item.category}</span>
                  <strong>{item.title}</strong>
                </button>
              ))}

              {!searchResults.length && (
                <p>Ingen resultater fundet.</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* ======================================================
          BRUGERMENU
      ====================================================== */}

      {menuOpen && (
        <div className="menu-panel">
          <div className="menu-heading">
            <span className="profile-circle">D</span>

            <div>
              <strong>Mit DR</strong>
              <small>Din personlige DR-oplevelse</small>
            </div>
          </div>

          <button onClick={() => navigate("Til dig")}>
            Til dig
          </button>

          <button
            onClick={() =>
              navigate("Til dig", "Mine interesser")
            }
          >
            Mine interesser
          </button>

          <button
            onClick={() =>
              navigate("Til dig", "Gemt indhold")
            }
          >
            Gemt indhold ({savedStories.length})
          </button>
        </div>
      )}
    </header>
  );
}