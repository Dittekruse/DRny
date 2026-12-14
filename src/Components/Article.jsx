
import { useEffect, useState } from "react";
import "./Article.css";

// ======================================================
// DR – FÆLLES ARTIKELSKABELON
// ======================================================

export default function Article({
  article,
  content = [],
  onBack,
  openStory,
  openTopic,
  savedStories = [],
  toggleSaved
}) {
  const [progress, setProgress] = useState(0);
  const [fontSize, setFontSize] = useState(20);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      const height =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        height > 0
          ? Math.min(100, window.scrollY / height * 100)
          : 0
      );
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.speechSynthesis?.cancel();
    };
  }, [article.id]);

  const related = content.filter(
    item => item.topic === article.topic &&
    item.id !== article.id
  );

  const broader = content.filter(item => item.id !== article.id && item.topic !== article.topic && item.section !== "Nyheder" && item.tags?.some(tag => article.tags?.includes(tag))).slice(0, 6);

  const paragraphs = Array.isArray(article.body)
    ? article.body
    : [];

  function readArticle() {
    if (!window.speechSynthesis) return;

    if (reading) {
      window.speechSynthesis.cancel();
      setReading(false);
      return;
    }

    const speech = new SpeechSynthesisUtterance(
      [
        article.title,
        article.description,
        ...paragraphs
      ].filter(Boolean).join(". ")
    );

    speech.lang = "da-DK";
    speech.onend = () => setReading(false);
    speech.onerror = () => setReading(false);

    setReading(true);
    window.speechSynthesis.speak(speech);
  }

  async function shareArticle() {
    const url = article.url || window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          url
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link kopieret");
      }
    } catch {
      // Brugeren kan have annulleret delingen.
    }
  }

  return (
    <div className="dr-article">

      {/* ARTIKLENS HEADER */}

      <header className="article-header">
        <button onClick={onBack} aria-label="Tilbage">
          ‹
        </button>

        <img src="/images/dr.png" alt="DR" />

        <button onClick={shareArticle} aria-label="Del artikel">
          ↑
        </button>

        <div
          className="article-progress"
          style={{ width: `${progress}%` }}
        />
      </header>

      {/* TEMABJÆLKE */}

      {article.topic && openTopic && (
        <button
          className="article-theme"
          onClick={() => openTopic(article.topic)}
        >
          <strong>
            {article.topic === "ukraine"
              ? "Krigen i Ukraine"
              : ({bilindustri: "Europas bilindustri", usa: "USA og Trump", haandbold: "EM i håndbold", serbien: "Serbien"}[article.topic] || article.category)}
          </strong>
          <span>SE TEMA ›</span>
        </button>
      )}

      {/* OVERSKRIFT */}

      <div className="article-container">

        <div className="article-category">
          {article.category}
        </div>

        <h1>{article.title}</h1>

        {article.description && (
          <p className="article-intro">
            {article.description}
          </p>
        )}

        {article.image && (
          <figure>
            <img src={article.image} alt={article.title} />
            {article.caption && (
              <figcaption>{article.caption}</figcaption>
            )}
          </figure>
        )}

        {/* ARTIKELFUNKTIONER */}

        <div className="article-tools">

          <button onClick={readArticle}>
            {reading ? "■ STOP" : "▷ LÆS OP"}
          </button>

          <button
            onClick={() =>
              setFontSize(size => size >= 26 ? 18 : size + 2)
            }
          >
            Aᴀ TEKST
          </button>

          <button onClick={() => toggleSaved?.(article.id)}>
            {savedStories.includes(article.id)
              ? "✓ GEMT"
              : "＋ GEM"}
          </button>

        </div>

        {article.author && (
          <div className="article-author">
            <span>Af</span>
            <strong>{article.author}</strong>
          </div>
        )}

        {/* ARTIKELTEKST */}

        <div
          className="article-body"
          style={{ fontSize }}
        >
          {paragraphs.length > 0 && <p className="article-preview-notice">Kort resumé til prototypen – ikke den originale artikeltekst.</p>}
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {!paragraphs.length && (
            <p className="article-preview-notice">
              Dette er en artikelvisning i prototypen.
              Den fulde artikeltekst er ikke tilgængelig i prototypen.
            </p>
          )}
        </div>

        

        {/* INDHOLD PÅ TVÆRS AF DR */}

        {related.length > 0 && (
          <section className="article-related">
            <h2>Forstå emnet fra flere perspektiver</h2>

            {related.map(item => (
              <button
                className="article-related-item"
                key={item.id}
                onClick={() => openStory?.(item)}
              >
                {item.image && (
                  <img src={item.image} alt="" />
                )}

                <div>
                  <span>{item.type}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </section>
        )}

        {broader.length > 0 && <section className="article-related"><h2>Beslægtede emner på TV og Lyd</h2>{broader.map(item => <button className="article-related-item" key={item.id} onClick={() => openStory(item)}>{item.image && <img src={item.image} alt="" />}<div><span>{item.type}</span><strong>{item.title}</strong></div></button>)}</section>}
      </div>
    </div>
  );
}
