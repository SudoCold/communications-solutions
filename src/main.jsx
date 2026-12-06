import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Info,
  ListFilter,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { chapters } from "./chapters";
import "./styles.css";

const chapterNumber = Number(
  new URLSearchParams(window.location.search).get("chapter"),
);
const chapter =
  chapters.find((item) => item.number === chapterNumber) || chapters[0];
const { items, questions, problems, topics } = chapter;
const STORAGE_KEY = chapter.storageKey;
function loadProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    const valid = (list) =>
      Array.isArray(list)
        ? list.filter((id) => items.some((item) => item.id === id))
        : [];
    return { saved: valid(value?.saved), reviewed: valid(value?.reviewed) };
  } catch {
    return { saved: [], reviewed: [] };
  }
}
function getView() {
  const hash = window.location.hash.slice(1);
  return hash === "problems" || hash.startsWith("p-")
    ? "problems"
    : hash === "saved"
      ? "saved"
      : "questions";
}
function Icon({ as: Component, ...props }) {
  return (
    <Component size={18} strokeWidth={1.7} aria-hidden="true" {...props} />
  );
}

function SignalArt() {
  const waves = Array.from({ length: 8 }, (_, i) => {
    const points = Array.from({ length: 241 }, (_, x) => {
      const y =
        110 +
        Math.sin(x / 14 + i * 0.22) * (30 + 32 * Math.sin(x / 85)) +
        i * 3;
      return `${x ? "L" : "M"}${x * 1.4} ${y.toFixed(2)}`;
    }).join(" ");
    return <path key={i} d={points} opacity={1 - i * 0.095} />;
  });
  return (
    <svg
      className="signal-art"
      viewBox="0 0 340 230"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
          <path
            d="M22 0H0V22"
            stroke="currentColor"
            strokeWidth=".5"
            opacity=".2"
          />
        </pattern>
      </defs>
      <rect width="340" height="230" fill="url(#grid)" />
      <g stroke="currentColor" strokeWidth="1.1">
        {waves}
      </g>
      <circle
        cx="169"
        cy="103"
        r="5"
        fill="var(--accent)"
        stroke="var(--paper)"
        strokeWidth="3"
      />
    </svg>
  );
}

function SystemDiagram() {
  return (
    <figure className="system-figure">
      <div className="flow" aria-hidden="true">
        <span>Information</span>
        <ArrowRight size={16} />
        <strong>Transmitter</strong>
        <ArrowRight size={16} />
        <strong>
          Channel<span>+ noise</span>
        </strong>
        <ArrowRight size={16} />
        <strong>
          Receiver<span>+ noise</span>
        </strong>
        <ArrowRight size={16} />
        <span>
          Recovered
          <br />
          information
        </span>
      </div>
      <figcaption>
        Information → transmitter → communication channel → receiver → recovered
        information. Noise can enter the channel and receiver.
      </figcaption>
    </figure>
  );
}

function StudyCard({
  item,
  open,
  onToggle,
  saved,
  onSave,
  reviewed,
  onReview,
}) {
  const solution = item.type === "problem" || !!item.steps;
  const label = `${item.type === "problem" ? "Problem" : "Question"} ${item.number}`;
  return (
    <article
      className={`study-card ${reviewed ? "is-reviewed" : ""} ${open ? "is-open" : ""}`}
      id={item.id}
    >
      <div className="card-top">
        <div className="card-meta">
          <a
            href={`#${item.id}`}
            aria-label={`Link to ${label.toLowerCase()}`}
            className="question-number"
          >
            {item.type === "problem" ? "P" : "Q"}
            {String(item.number).padStart(2, "0")}
          </a>
          <span className="meta-divider" />
          <span>{item.topic}</span>
          {reviewed && (
            <span className="reviewed-tag">
              <Icon as={Check} size={13} />
              Reviewed
            </span>
          )}
        </div>
        <button
          className={`icon-button save-button ${saved ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={`${saved ? "Unsave" : "Save"} ${label.toLowerCase()}`}
          aria-pressed={saved}
        >
          <Icon as={Bookmark} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <h3 tabIndex={-1}>{item.prompt}</h3>
      <div className="card-bottom">
        <button
          className="reveal-button"
          aria-expanded={open}
          aria-controls={`answer-${item.id}`}
          onClick={onToggle}
        >
          <Icon as={open ? EyeOff : Eye} size={16} />
          {open
            ? `Hide ${solution ? "solution" : "answer"}`
            : `Reveal ${solution ? "solution" : "answer"}`}
          <Icon as={ChevronDown} size={14} className={open ? "rotate" : ""} />
          <span className="sr-only"> for {label.toLowerCase()}</span>
        </button>
        <span className="page-reference">p. {item.page}</span>
      </div>
      <div id={`answer-${item.id}`} hidden={!open}>
        {open && (
          <div className="answer-content">
            <div className="answer-eyebrow">
              {solution ? "THE SOLUTION" : "THE SHORT ANSWER"}
            </div>
            <p className="answer-text">{item.answer}</p>
            {item.diagram && <SystemDiagram />}
            {item.steps && (
              <ol className="solution-steps">
                {item.steps.map(([title, text]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            )}
            <div className="answer-footer">
              <span>
                <Icon as={BookOpen} size={14} /> Chapter {chapter.number} ·{" "}
                {label}
              </span>
              <button
                className={`review-button ${reviewed ? "checked" : ""}`}
                onClick={onReview}
                aria-pressed={reviewed}
              >
                <Icon as={reviewed ? CheckCheck : Check} size={16} />
                {reviewed ? "Reviewed" : "Mark as reviewed"}
                <span className="sr-only">: {label.toLowerCase()}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function App() {
  const [view, setView] = useState(getView);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [onlyUnreviewed, setOnlyUnreviewed] = useState(false);
  const [opened, setOpened] = useState({});
  const [progress, setProgress] = useState(loadProgress);
  const [storageError, setStorageError] = useState(false);
  const headingRef = useRef(null);
  const aboutRef = useRef(null);
  const resetRef = useRef(null);
  const pendingScroll = useRef(null);
  const initialHash = useRef(window.location.hash);
  useEffect(() => {
    document.title = `Chapter ${chapter.number} · Signal Notes`;
  }, []);
  const searchRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [progress]);

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1);
      const target = items.find((item) => item.id === hash);
      setOpened({});

      setView(getView());
      setQuery("");
      setTopic("all");
      setOnlyUnreviewed(false);
      if (target) {
        pendingScroll.current = target.id;
      } else if (["questions", "problems", "saved"].includes(hash)) {
        pendingScroll.current = "study-heading";
      }
    }
    window.addEventListener("hashchange", syncHash);
    if (/^#[qp]-\d+$/.test(initialHash.current)) syncHash();
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    if (pendingScroll.current) {
      const node = document.getElementById(pendingScroll.current);
      if (node) {
        node.scrollIntoView({ block: "start" });
        (node.querySelector("h3") || node).focus();
        pendingScroll.current = null;
      }
    }
  });

  function navigate(next) {
    if (window.location.hash === `#${next}`)
      headingRef.current?.scrollIntoView({ block: "start" });
    else window.location.hash = next;
  }
  function toggleProgress(key, id) {
    if (
      (key === "saved" && view === "saved") ||
      (key === "reviewed" && onlyUnreviewed)
    )
      pendingScroll.current = "study-heading";
    setProgress((previous) => ({
      ...previous,
      [key]: previous[key].includes(id)
        ? previous[key].filter((x) => x !== id)
        : [...previous[key], id],
    }));
  }
  const base =
    view === "problems"
      ? problems
      : view === "saved"
        ? items.filter((item) => progress.saved.includes(item.id))
        : questions;
  const filtered = base.filter(
    (item) =>
      (topic === "all" || item.topic === topic) &&
      (!onlyUnreviewed || !progress.reviewed.includes(item.id)) &&
      `${item.prompt} ${item.topic} ${item.type} ${item.number} ${item.id}`
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const count = progress.reviewed.length;
  const percent = Math.round((count / items.length) * 100);
  const viewTitle =
    view === "problems"
      ? "Work through the problems."
      : view === "saved"
        ? "Keep the important ones close."
        : "Start with a question.";
  const hasFilters = !!query || topic !== "all" || onlyUnreviewed;
  function clearFilters() {
    setQuery("");
    setTopic("all");
    setOnlyUnreviewed(false);
  }

  return (
    <>
      <a href="#main-heading" className="skip-link">
        Skip to content
      </a>
      <aside className="sidebar">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Icon as={Activity} size={24} />
          </span>
          signal<span className="brand-light">notes</span>
          <span className="brand-dot">.</span>
        </a>
        <div className="sidebar-body">
          <div className="workspace-label">THE STUDY DESK</div>
          <div className="book-label">
            <Icon as={BookOpen} size={20} />
            <span>
              Principles of Electronic
              <br />
              Communication Systems
            </span>
          </div>
          <div className="edition">Louis E. Frenzel Jr. · 4th edition</div>
          <div className="chapter-nav">
            <span className="chapter-index">{chapter.label}</span>
            <div>
              <strong>{chapter.title}</strong>
              <span>CHAPTER {chapter.number === 1 ? "ONE" : "TWO"}</span>
            </div>
          </div>
          <nav aria-label="Study sections" className="section-nav">
            <a
              href="#questions"
              aria-current={view === "questions" ? "page" : undefined}
            >
              <Icon as={BookOpen} />
              <span>Questions</span>
              <span className="nav-count">{questions.length}</span>
            </a>
            <a
              href="#problems"
              aria-current={view === "problems" ? "page" : undefined}
            >
              <Icon as={Sparkles} />
              <span>Problems</span>
              <span className="nav-count">
                {String(problems.length).padStart(2, "0")}
              </span>
            </a>
            <a
              href="#saved"
              aria-current={view === "saved" ? "page" : undefined}
            >
              <Icon as={Bookmark} />
              <span>Saved for later</span>
              <span className="nav-count">{progress.saved.length}</span>
            </a>
          </nav>
          <div className="sidebar-note">
            <span className="little-line" />
            <p>
              A little practice.
              <br />A clearer understanding.
            </p>
            <span>One question at a time.</span>
          </div>
        </div>
        <div className="progress-panel">
          <div className="progress-heading">
            <span>Your chapter progress</span>
            <strong>{percent}%</strong>
          </div>
          <progress
            aria-label="Chapter items reviewed"
            value={count}
            max={items.length}
          />
          <div className="progress-caption">
            <span>
              {count} of {items.length} reviewed
            </span>
            <button
              className="reset-button"
              aria-label="Reset reviewed progress"
              onClick={() => resetRef.current.showModal()}
              disabled={!count}
            >
              <Icon as={RotateCcw} size={14} />
            </button>
          </div>
          <span className="local-note">
            {storageError
              ? "Progress kept for this visit only"
              : "Saved on this device"}
          </span>
        </div>
        <button
          className="about-button"
          onClick={() => aboutRef.current.showModal()}
        >
          <Icon as={Info} size={16} />
          About this companion
          <ChevronRight size={14} aria-hidden="true" />
        </button>
      </aside>

      <div className="main-shell" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Study companion</span>
            <ChevronRight size={13} aria-hidden="true" />
            <strong>Chapter {chapter.label}</strong>
          </div>
          <span className="self-paced">
            <span />
            Made for your own pace
          </span>
        </header>
        <main>
          <nav className="chapter-switcher" aria-label="Chapters">
            <span className="chapter-switcher-label">YOUR CHAPTERS</span>
            {chapters.map((entry) => (
              <a
                key={entry.number}
                href={`?chapter=${entry.number}`}
                aria-current={
                  chapter.number === entry.number ? "page" : undefined
                }
              >
                <BookOpen size={15} aria-hidden="true" />
                Chapter {entry.number}
              </a>
            ))}
          </nav>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow">
                <span />
                CHAPTER {chapter.label} <span className="eyebrow-rule" />{" "}
                {chapter.eyebrow}
              </div>
              <h1 id="main-heading" tabIndex={-1}>
                {chapter.heading[0]}
                <br />
                <em>{chapter.heading[1]}</em>
              </h1>
              <p>
                A clearer understanding starts with a little practice.
                <br className="desktop-break" /> Think it through, then reveal
                the answer when you’re ready.
              </p>
              <a className="start-link" href="#study-heading">
                Let’s get into it <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-visual">
              <span className="diagram-label">
                A LITTLE SIGNAL. A LOT OF POSSIBILITY.
              </span>
              <SignalArt />
              <span className="diagram-caption">
                THE CHAPTER {chapter.label} COLLECTION <span>↗</span>
              </span>
            </div>
          </section>
          <div className="chapter-stats">
            <span>
              <strong>{questions.length}</strong> review questions
            </span>
            <span>
              <strong>{String(problems.length).padStart(2, "0")}</strong> worked
              problems
            </span>
            <span className="hidden-stat">
              <Icon as={EyeOff} size={16} />
              Answers hidden until you’re ready
            </span>
          </div>

          <section className="study-section" aria-labelledby="study-heading">
            <div className="section-intro">
              <div>
                <span className="eyebrow section-eyebrow">
                  RECALL. REVEAL. REPEAT.
                </span>
                <h2 id="study-heading" ref={headingRef} tabIndex={-1}>
                  {viewTitle}
                </h2>
              </div>
              <span className="source-note">
                FROM THE END OF CHAPTER {chapter.number}{" "}
                <span>pp. {chapter.pages}</span>
              </span>
            </div>
            <div className="study-toolbar">
              <div
                className="view-switch"
                role="group"
                aria-label="Choose study collection"
              >
                {[
                  ["questions", "Questions", questions.length],
                  ["problems", "Problems", problems.length],
                  ["saved", "Saved", progress.saved.length],
                ].map(([key, label, total]) => (
                  <button
                    key={key}
                    aria-pressed={view === key}
                    onClick={() => navigate(key)}
                  >
                    {key === "saved" && <Icon as={Bookmark} size={14} />}{" "}
                    {label}
                    <span>{total}</span>
                  </button>
                ))}
              </div>
              <button
                className="hide-all"
                onClick={() => setOpened({})}
                disabled={!Object.values(opened).some(Boolean)}
              >
                <Icon as={EyeOff} size={15} />
                Hide answers
              </button>
            </div>
            <search className="filters" aria-label="Filter study items">
              <div className="search-field">
                <label htmlFor="study-search">
                  <Icon as={Search} size={17} />
                  <span className="sr-only">Search questions and problems</span>
                </label>
                <input
                  id="study-search"
                  ref={searchRef}
                  type="search"
                  placeholder="Find a question, topic, or keyword…"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                  }}
                />
                {query && (
                  <button
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery("");
                      searchRef.current.focus();
                    }}
                    className="clear-search"
                  >
                    <Icon as={X} size={15} />
                  </button>
                )}
              </div>
              <div className="topic-field">
                <Icon as={ListFilter} size={16} />
                <label htmlFor="topic" className="sr-only">
                  Filter by topic
                </label>
                <select
                  id="topic"
                  value={topic}
                  onChange={(event) => {
                    setTopic(event.target.value);
                  }}
                >
                  <option value="all">All topics</option>
                  {topics.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <Icon as={ChevronDown} size={14} />
              </div>
            </search>
            <div className="results-meta">
              <span role="status" aria-live="polite" aria-atomic="true">
                {filtered.length}{" "}
                {view === "problems"
                  ? "problems"
                  : view === "saved"
                    ? "saved items"
                    : "questions"}
                {hasFilters ? " found" : " to explore"}
              </span>
              <label className="review-filter">
                <input
                  type="checkbox"
                  checked={onlyUnreviewed}
                  onChange={(event) => {
                    setOnlyUnreviewed(event.target.checked);
                  }}
                />
                Still to review
              </label>
            </div>
            <div className="cards">
              {filtered.map((item) => (
                <StudyCard
                  key={item.id}
                  item={item}
                  open={!!opened[item.id]}
                  onToggle={() =>
                    setOpened((previous) => ({
                      ...previous,
                      [item.id]: !previous[item.id],
                    }))
                  }
                  saved={progress.saved.includes(item.id)}
                  onSave={() => toggleProgress("saved", item.id)}
                  reviewed={progress.reviewed.includes(item.id)}
                  onReview={() => toggleProgress("reviewed", item.id)}
                />
              ))}
            </div>
            {!filtered.length && (
              <div className="empty-state">
                <Icon
                  as={view === "saved" && !hasFilters ? Bookmark : Search}
                  size={32}
                />
                <h3>
                  {view === "saved" && !hasFilters
                    ? "A place for the ones worth revisiting."
                    : "Nothing here just yet."}
                </h3>
                <p>
                  {view === "saved" && !hasFilters
                    ? "Use the bookmark on any question or problem to save it here."
                    : "Try a different search or clear your filters to keep studying."}
                </p>
                <button
                  className="primary-button"
                  onClick={
                    hasFilters ? clearFilters : () => navigate("questions")
                  }
                >
                  {hasFilters ? "Clear filters" : "Explore questions"}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
            {filtered.length > 0 && (
              <div className="list-bottom">
                <span>
                  Showing all {filtered.length}{" "}
                  {view === "problems"
                    ? "problems"
                    : view === "saved"
                      ? "saved items"
                      : "questions"}
                </span>
                <span className="end-note">
                  <Icon as={Check} size={15} />
                  You’ve reached the end of this collection.
                </span>
              </div>
            )}
            {view === "questions" && !hasFilters && (
              <button
                className="next-collection"
                onClick={() => navigate("problems")}
              >
                <span>
                  <small>PUT IT INTO PRACTICE</small>
                  <strong>Ready for the problems?</strong>
                </span>
                <ArrowRight aria-hidden="true" />
              </button>
            )}
          </section>
          <footer className="page-footer">
            <span className="footer-brand">
              <Icon as={Activity} size={17} />
              signalnotes.
            </span>
            <p>
              A personal study companion to Frenzel’s{" "}
              <cite>Principles of Electronic Communication Systems</cite>, 4th
              ed.
            </p>
            <button onClick={() => aboutRef.current.showModal()}>
              Source & study notes <Icon as={ArrowRight} size={13} />
            </button>
          </footer>
        </main>
      </div>
      <dialog
        className="info-dialog"
        ref={aboutRef}
        aria-labelledby="about-title"
      >
        <div className="dialog-top">
          <span className="eyebrow">THE FINE PRINT</span>
          <form method="dialog">
            <button className="icon-button" aria-label="Close about dialog">
              <Icon as={X} />
            </button>
          </form>
        </div>
        <h2 id="about-title">A companion for your study desk.</h2>
        <p>
          Based on the end-of-chapter questions and problems in{" "}
          <cite>Principles of Electronic Communication Systems</cite> by Louis
          E. Frenzel Jr., fourth edition, McGraw-Hill Education (2016).
        </p>
        <p>
          Chapter 1 includes Questions 1–65 and Problems 1–3 on printed pages
          28–29 (PDF pages 43–44). Chapter 2 includes Questions 1–16 and
          Problems 1–25 on printed pages 90–91 (PDF pages 105–106). Answers are
          original study explanations, not an official publisher answer key.
        </p>
        <p>
          Each chapter has its own page, bookmarks, and review progress. All
          questions and problems appear immediately; answers remain hidden until
          revealed. Chapter 1 wavelength calculations use c ≈ 3.00 × 10⁸ m/s;
          Chapter 2 solutions state circuit and waveform assumptions where
          needed. Lectures, online activities, critical-thinking exercises, and
          Chapters 3 onward are excluded.
        </p>
        <div className="privacy-note">
          <Icon as={ShieldCheck} size={22} />
          <p>
            Bookmarks and reviewed items stay in this browser’s local storage.
            Answers start hidden on every visit. The source PDF is not uploaded
            to this site.
          </p>
        </div>
      </dialog>
      <dialog
        className="info-dialog reset-dialog"
        ref={resetRef}
        aria-labelledby="reset-title"
      >
        <h2 id="reset-title">Start a fresh review?</h2>
        <p>
          This clears your reviewed marks for all {items.length} items in
          Chapter {chapter.number}. Your bookmarks and other chapter’s progress
          will stay in place.
        </p>
        <form method="dialog" className="dialog-actions">
          <button className="secondary-button" value="cancel">
            Keep progress
          </button>
          <button
            className="primary-button"
            value="reset"
            onClick={() =>
              setProgress((previous) => ({ ...previous, reviewed: [] }))
            }
          >
            Reset progress
          </button>
        </form>
      </dialog>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
