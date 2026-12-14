// ======================================================
// DR – FÆLLES NAVIGATION
// ======================================================

export const navigation = {
  Nyheder: [
    "Forside",
    "Seneste nyt",
    "Video",
    "Menu",
  ],

  "Til dig": [
    "Overblik",
    "Aktuelle emner",
    "Mine interesser",
    "Gemt indhold",
  ],

  TV: [
    "Forside",
    "Live",
    "Kategorier",
    "Børn",
    "Ultra",
    "TV-guide",
  ],

  Lyd: [
    "Hjem",
    "Udforsk",
    "Live",
    "Din lyd",
  ],
};

// ======================================================
// HOVEDNAVIGATION
// ======================================================

export default function Navigation({
  activeSection,
  changeSection,
}) {
  return (
    <nav className="main-navigation">
      {Object.keys(navigation).map((section) => (
        <button
          key={section}
          className={`main-nav-item ${
            activeSection === section ? "active" : ""
          }`}
          onClick={() => changeSection(section)}
        >
          {section}
        </button>
      ))}
    </nav>
  );
}

// ======================================================
// UNDERNAVIGATION
// ======================================================

export function SubNavigation({
  activeSection,
  activeSubcategory,
  changeSubcategory,
}) {
  return (
    <nav className="sub-navigation">
      <div className="sub-navigation-inner">
        {navigation[activeSection].map((item) => (
          <button
            key={item}
            className={`sub-nav-item ${
              activeSubcategory === item ? "selected" : ""
            }`}
            onClick={() => changeSubcategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
}