import { useState, useEffect } from "react";

import DemoPlayer from "./Components/DemoPlayer";
import Article from "./Components/Article";
import Header from "./Components/Header";
import { navigation } from "./Components/Navigation";

import Nyheder from "./pages/Nyheder/Nyheder";
import TV from "./pages/TV/TV";
import Lyd from "./pages/Lyd/Lyd";
import TilDig from "./pages/TilDig/TilDig";

import { nyhederData } from "./pages/Nyheder/NyhederData";
import { tvData } from "./pages/TV/TVData";
import { lydData } from "./pages/Lyd/LydData";
import { topics } from "./pages/TilDig/TilDigdata";

// ======================================================
// FÆLLES DATA – PÅ TVÆRS AF DR
// ======================================================

const content = [
  ...nyhederData,
  ...tvData,
  ...lydData,
];

// ======================================================
// LOKAL LAGRING
// ======================================================

function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);

      return stored
        ? JSON.parse(stored)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Appen fungerer stadig uden lokal lagring.
    }
  }, [key, value]);

  return [value, setValue];
}

// ======================================================
// DR – HOVEDKOMPONENT
// ======================================================

export default function App() {
  const [activeSection, setActiveSection] = useState("Til dig");
  const [activeSubcategory, setActiveSubcategory] =
    useState("Overblik");

  const [view, setView] = useState("page");
  const [activeTopic, setActiveTopic] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);

  const [savedStories, setSavedStories] = useStoredState(
    "dr-saved-stories",
    []
  );

  const [selectedInterests, setSelectedInterests] =
    useStoredState(
      "dr-interests",
      ["Nyheder", "Sport", "Dokumentar"]
    );

  const [profileReady, setProfileReady] = useStoredState("dr-onboarding-v5", false);
  const [feedback, setFeedback] = useStoredState("dr-feedback-v5", {});
  const finishProfile = (choices) => { setSelectedInterests(choices); setProfileReady(true); changeSection("Til dig"); };
  const rateStory = (id, value) => setFeedback(old => ({...old, [id]: old[id] === value ? 0 : value}));
  const [history, setHistory] = useStoredState(
    "dr-history",
    []
  );

  // ======================================================
  // NAVIGATION
  // ======================================================

  const changeSection = (section) => {
    setActiveSection(section);
    setActiveSubcategory(navigation[section][0]);
    setView("page");
    setActiveTopic(null);
    setSelectedStory(null);

    window.scrollTo(0, 0);
  };

  const changeSubcategory = (subcategory) => {
    setActiveSubcategory(subcategory);
    setView("page");
    setActiveTopic(null);
    setSelectedStory(null);

    window.scrollTo(0, 0);
  };

  // ======================================================
  // GEMT INDHOLD
  // ======================================================

  const toggleSaved = (id) => {
    setSavedStories((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  // ======================================================
  // BRUGERINTERESSER
  // ======================================================

  const toggleInterest = (interest) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  // ======================================================
  // EMNESIDER OG BRUGERHISTORIK
  // ======================================================

  const openTopic = (topic) => {
    topic = typeof topic === "string" ? topics.find(item => item.id === topic) : topic;
    if (!topic) return;

    setActiveTopic(topic);
    setSelectedStory(null);
    setView("topic");

    window.scrollTo(0, 0);
  };

  const openStory = (story) => {
    setSelectedStory(story);
    setView("detail");

    setHistory((current) => [
      ...current,
      {
        id: story.id,
        topic: story.topic,
        section: story.section,
        timestamp: Date.now(),
      },
    ].slice(-100));

    window.scrollTo(0, 0);
  };

  // ======================================================
  // FÆLLES INDHOLDSKORT
  // ======================================================

  const StoryGrid = ({ items }) => (
    <div className="story-grid">
      {items.map((item) => (
        <article className="story-card" key={item.id}>
          <div className="story-image-wrap">
            {item.image && <img src={item.image} alt="" />}

            <span className="story-type">
              {item.type}
            </span>

            <button
              className="save-button"
              onClick={() => toggleSaved(item.id)}
            >
              {savedStories.includes(item.id) ? "♥" : "♡"}
            </button>
          </div>

          <div className="story-copy">
            <span className="story-category">
              {item.category}
            </span>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <button
              className="story-read-more"
              onClick={() => openStory(item)}
            >
              Oplev mere →
            </button>
          </div>
        </article>
      ))}
    </div>
  );

  // ======================================================
  // FÆLLES EMNESIDE
  // ======================================================

  const TopicPage = () => {
    const items = content.filter(item => item.topic === activeTopic.id);
    return <section className="topic-page">
      <div className="topic-content-intro">
        <button className="text-link" onClick={() => changeSection("Til dig")}>← Til dig</button>
        <span className="section-kicker">PÅ TVÆRS AF DR</span>
        <h1>{activeTopic.name}</h1>
        <p>Læs, se og lyt til indhold om samme emne.</p>
        
      </div>
      {[["Nyheder", "Læs"], ["TV", "Se"], ["Lyd", "Lyt"]].map(([section, title]) => {
        const matches = items.filter(item => item.section === section);
        return <section className="topic-media-section" key={section}><h2>{title} – {section}</h2>
          {matches.length ? <StoryGrid items={matches} /> : <p>Der er endnu ikke tilføjet indhold om dette emne i denne sektion.</p>}
        </section>;
      })}
    </section>;
  };

  // ======================================================
  // PROGRAMSIDER – TV OG LYD
  // ======================================================
  const StoryDetail = () => {
    const item = selectedStory;
    const topic = topics.find(t => t.id === item.topic);
    const related = content.filter(other => other.id !== item.id && other.topic === item.topic);
    const broader = content.filter(other => other.id !== item.id && other.topic !== item.topic && other.section !== item.section && other.tags?.some(tag => item.tags?.includes(tag))).slice(0, 6);
    const isTV = item.section === "TV";
    return <section className="dr-program-detail">
      <button className="text-link" onClick={() => setView(activeTopic ? "topic" : "page")}>← Tilbage</button>
      <div className={`dr-program-hero ${isTV ? "is-tv" : "is-audio"}`}>
        {item.image && <img src={item.image} alt={item.title} />}
        <div><span className="section-kicker">{item.type} · {item.category}</span><h1>{item.title}</h1><p>{item.description}</p>
          <DemoPlayer key={item.id} title={item.title} video={isTV} />
          <button className="secondary-button" onClick={() => toggleSaved(item.id)}>{savedStories.includes(item.id) ? "♥ Gemt" : "♡ Gem til senere"}</button>
          {topic && <button className="text-link" onClick={() => openTopic(topic)}>Se tema: {topic.name} →</button>}
        </div>
      </div>
      <p className="dr-program-note">Afspilning er simuleret i prototypen.</p>
      {related.length > 0 && <section className="topic-media-section"><h2>Mere om samme emne</h2><StoryGrid items={related} /></section>}
      {broader.length > 0 && <section className="topic-media-section"><h2>Beslægtede emner på tværs af DR</h2><StoryGrid items={broader} /></section>}
    </section>;
  };

  // ======================================================
  // FÆLLES PROPS
  // ======================================================

  const pageProps = {
    activeSubcategory,
    profileReady, finishProfile, feedback, rateStory,
    editProfile: () => {setProfileReady(false); changeSection("Til dig");},
    content,
    savedStories,
    selectedInterests,
    history,
    toggleSaved,
    toggleInterest,
    openStory,
    openTopic,
    changeSubcategory,
    changeSection,
  };

  // ======================================================
  // VÆLG AKTIV SIDE
  // ======================================================

  const renderPage = () => {
    if (!profileReady) return <TilDig {...pageProps} />;
    if (view === "topic" && activeTopic) {
      return <TopicPage />;
    }

    if (view === "detail" && selectedStory) {
      return selectedStory.section === "Nyheder" ? <Article article={selectedStory} content={content} onBack={() => setView(activeTopic ? "topic" : "page")} openStory={openStory} openTopic={topics.some(t => t.id === selectedStory.topic) ? openTopic : undefined} savedStories={savedStories} toggleSaved={toggleSaved} /> : <StoryDetail />;
    }

    switch (activeSection) {
      case "Nyheder":
        return <Nyheder key={activeSubcategory} {...pageProps} />;

      case "TV":
        return <TV key={activeSubcategory} {...pageProps} />;

      case "Lyd":
        return <Lyd key={activeSubcategory} {...pageProps} />;

      case "Til dig":
        return <TilDig {...pageProps} />;

      default:
        return <Nyheder {...pageProps} />;
    }
  };

  // ======================================================
  // HOVEDRENDER
  // ======================================================

  return (
    <div className="app-shell">
      {profileReady && !(view === "detail" && selectedStory?.section === "Nyheder") && <Header
        activeSection={activeSection}
        activeSubcategory={activeSubcategory}
        changeSection={changeSection}
        changeSubcategory={changeSubcategory}
        content={content}
        openStory={openStory}
        savedStories={savedStories}
      />}

      <main>
        {renderPage()}
      </main>

      <footer className="site-footer">
        <div className="footer-brand">DR</div>
        <p>Forskellige sammen.</p>
        <span>Eksamensprototype · DR</span>
      </footer>
    </div>
  );
}