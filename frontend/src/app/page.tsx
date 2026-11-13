"use client";

import { useState } from "react";
import styles from "./page.module.css";

const margins = [
  {
    id: 1,
    author: "You",
    page: 3,
    citation: "We often mistake the accumulation of information for the development of understanding.",
    content:
      "This is an interesting distinction. Knowing more doesn't necessarily mean understanding more.",
    own: true,
  },
  {
    id: 2,
    author: "Elira",
    page: 5,
    citation: "The act of writing is also an act of thinking.",
    content:
      "I think this is why writing things down helps me understand difficult concepts.",
    own: false,
  },
  {
    id: 3,
    author: "You",
    page: 7,
    citation: "Attention is perhaps the most valuable resource we possess.",
    content:
      "Worth coming back to. This connects to the earlier paragraph.",
    own: true,
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"yours" | "all">("yours");

  const visibleMargins =
    activeTab === "yours" ? margins.filter((margin) => margin.own) : margins;

  return (
    <main className={styles.layout}>
      {/* Left navigation */}
      <nav className={styles.navigation}>
        <a href="/" className={styles.logo} aria-label="Deblog home">
          d.
        </a>

        <div className={styles.navLinks}>
          <button className={`${styles.navButton} ${styles.activeNav}`} aria-label="Reading">
            <span>⌂</span>
          </button>

          <button className={styles.navButton} aria-label="Library">
            <span>▤</span>
          </button>

          <button className={styles.navButton} aria-label="Your profile">
            <span>○</span>
          </button>
        </div>

        <button className={styles.profileButton} aria-label="Account">
          A
        </button>
      </nav>

      {/* Main reading area */}
      <section className={styles.reader}>
        <article className={styles.article}>
          <div className={styles.articleHeader}>
            <span className={styles.eyebrow}>ESSAY · 8 MIN READ</span>
            <h1>The quiet architecture of attention</h1>
            <p className={styles.articleSubtitle}>
              On reading, thinking, and the things we choose to notice.
            </p>
          </div>

          <div className={styles.articleBody}>
            <p>
              We live in a time where information is abundant, but attention
              has become increasingly scarce. Every day, we are presented
              with more ideas, more opinions, and more things demanding our
              attention than we could possibly process.
            </p>

            <p>
              Yet, somewhere along the way, we started confusing the
              accumulation of information with the development of
              understanding. We read more, but do we necessarily understand
              more?
            </p>

            <p>
              Perhaps the problem is not that we lack access to knowledge,
              but that we rarely give ourselves enough time to sit with it.
              To question it. To disagree with it. To connect it to something
              we already know.
            </p>

            <blockquote>
              The act of reading should not end when the last sentence is
              reached. Sometimes, that is where the real thinking begins.
            </blockquote>

            <p>
              This is where attention becomes important. Not as a passive
              act of looking at something, but as an active decision to
              engage with an idea. To give it enough room to challenge
              what we believe.
            </p>

            <p>
              Writing in the margins is one way of doing this. A question,
              a disagreement, a connection to another idea. Small
              interruptions that turn reading into a conversation.
            </p>
          </div>
        </article>
      </section>

      {/* Right sidebar */}
      <aside className={styles.sidebar}>
        <header className={styles.details}>
          <h2>The quiet architecture of attention</h2>

          <p className={styles.author}>By Arti Selimi</p>

          <div className={styles.rating}>
            <span>★</span>
            <span>4.8</span>
            <span className={styles.ratingCount}>(24)</span>
          </div>

          <div className={styles.genres}>
            <span>Essay</span>
            <span>Philosophy</span>
            <span>Psychology</span>
          </div>
        </header>

        <section className={styles.marginSection}>
          <div className={styles.tabs}>
            <button
              className={activeTab === "yours" ? styles.activeTab : ""}
              onClick={() => setActiveTab("yours")}
            >
              Your margins
            </button>

            <button
              className={activeTab === "all" ? styles.activeTab : ""}
              onClick={() => setActiveTab("all")}
            >
              All margins
            </button>
          </div>

          <div className={styles.marginList}>
            {visibleMargins.map((margin) => (
              <article className={styles.marginCard} key={margin.id}>
                <div className={styles.marginMeta}>
                  <span>{margin.author}</span>
                  <span>Page {margin.page}</span>
                </div>

                <blockquote className={styles.citation}>
                  "{margin.citation}"
                </blockquote>

                <p className={styles.marginContent}>{margin.content}</p>
              </article>
            ))}

            {visibleMargins.length === 0 && (
              <p className={styles.emptyState}>
                You haven't written any margins yet.
              </p>
            )}
          </div>

          <button className={styles.seeAll}>
            See all margins <span>→</span>
          </button>
        </section>
      </aside>
    </main>
  );
}
