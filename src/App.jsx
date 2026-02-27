import React, { useEffect, useMemo, useState } from "react";
import { fetchAllCategories } from "./api";

const FALLBACK_POSTER =
  "https://placehold.co/300x450/111111/ffffff?text=No+Poster";

function Sidebar() {
  const icons = ["H", "S", "F", "N", "L"];

  return (
    <aside className="sidebar">
      <div className="logo">NETFLIX</div>
      <div className="icon-list">
        {icons.map((icon) => (
          <button key={icon} className="icon-btn" type="button" aria-label={`menu-${icon}`}>
            {icon}
          </button>
        ))}
      </div>
    </aside>
  );
}

function Hero({ item }) {
  if (!item) {
    return (
      <section className="hero hero-empty">
        <h1>Netflix Style Browser</h1>
        <p>Loading featured title...</p>
      </section>
    );
  }

  const bgImage = item.Poster && item.Poster !== "N/A" ? item.Poster : FALLBACK_POSTER;

  return (
    <section className="hero" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="overlay" />
      <div className="hero-content">
        <p className="hero-tag">Featured</p>
        <h1>{item.Title}</h1>
        <p>{item.Year} | {item.Type?.toUpperCase()}</p>
        <div className="hero-actions">
          <button type="button" className="play-btn">Play</button>
          <button type="button" className="info-btn">More Info</button>
        </div>
      </div>
    </section>
  );
}

function Row({ title, items }) {
  return (
    <section className="row">
      <h2>{title}</h2>
      <div className="cards">
        {items.map((item) => {
          const image = item.Poster && item.Poster !== "N/A" ? item.Poster : FALLBACK_POSTER;

          return (
            <article key={item.imdbID} className="card" title={item.Title}>
              <img src={image} alt={item.Title} loading="lazy" />
              <div className="card-meta">
                <p>{item.Title}</p>
                <span>{item.Year}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchAllCategories();
        if (active) {
          setRows(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, []);

  const featured = useMemo(() => {
    const allItems = rows.flatMap((row) => row.items || []);
    return (
      allItems.find((item) => /money heist|la casa de papel/i.test(item.Title)) ||
      rows?.[0]?.items?.[0]
    );
  }, [rows]);

  return (
    <div className="app">
      <Sidebar />
      <main className="content">
        <Hero item={featured} />

        {loading && <p className="status">Loading titles...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && rows.map((row) => <Row key={row.title} title={row.title} items={row.items} />)}
      </main>
    </div>
  );
}


