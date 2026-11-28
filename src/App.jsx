import { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import BookCard from './components/BookCard.jsx';
import LoadingSkeleton from './components/LoadingSkeleton.jsx';
import EmptyState from './components/EmptyState.jsx';
import { useDebounce } from './hooks/useDebounce.js';
import './App.css';

const DISCOVER_TOPICS = [
  {
    title: 'Classic Literature',
    query: 'classic literature',
    description: 'Enduring novels, foundational poetry, and literary milestones across eras.',
  },
  {
    title: 'Science & Cosmos',
    query: 'astrophysics cosmology',
    description: 'Accessible explorations of physics, astronomy, and the natural universe.',
  },
  {
    title: 'Design & Architecture',
    query: 'architecture industrial design',
    description: 'Monographs on spatial craft, typography, and thoughtful everyday objects.',
  },
  {
    title: 'Speculative Fiction',
    query: 'science fiction nebula',
    description: 'Visionary world-building, future histories, and acclaimed sci-fi narratives.',
  },
  {
    title: 'World History',
    query: 'world history civilizations',
    description: 'Deep archival accounts of empires, trade routes, and cultural shifts.',
  },
  {
    title: 'Modern Mystery',
    query: 'detective mystery thriller',
    description: 'Classic whodunits, investigative fiction, and atmospheric suspense.',
  },
];

function BookDetailModal({ book, onClose }) {
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
  }, [book]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!book) {
    return null;
  }

  const title = book.title?.trim() || 'Untitled Book';
  const authors =
    Array.isArray(book.author_name) && book.author_name.length > 0
      ? book.author_name.join(', ')
      : 'Unknown Author';
  const publishYear = book.first_publish_year
    ? String(book.first_publish_year)
    : 'Year unknown';
  const publishers =
    Array.isArray(book.publisher) && book.publisher.length > 0
      ? book.publisher.slice(0, 4).join(', ')
      : 'Publisher unavailable';
  const editionLabel =
    typeof book.edition_count === 'number' && book.edition_count > 0
      ? `${book.edition_count.toLocaleString()} ${book.edition_count === 1 ? 'edition' : 'editions'}`
      : 'Edition count unavailable';
  const subjects =
    Array.isArray(book.subject) && book.subject.length > 0
      ? book.subject.slice(0, 5)
      : [];
  const openLibraryUrl = book.key
    ? `https://openlibrary.org${book.key}`
    : `https://openlibrary.org/search?q=${encodeURIComponent(title)}`;
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close book details"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="modal-layout">
          <div className="modal-cover-column">
            {coverUrl && !coverFailed ? (
              <img
                src={coverUrl}
                alt={`Cover of ${title}`}
                className="modal-cover-image"
                referrerPolicy="no-referrer"
                onLoad={(event) => {
                  if (
                    event.currentTarget.naturalWidth <= 1 ||
                    event.currentTarget.naturalHeight <= 1
                  ) {
                    setCoverFailed(true);
                  }
                }}
                onError={() => setCoverFailed(true)}
              />
            ) : (
              <div className="book-cover-fallback cover-theme-navy modal-cover-fallback" aria-hidden="true">
                <div className="cover-spine" />
                <div className="cover-fallback-content">
                  <span className="cover-fallback-title">{title}</span>
                  <span className="cover-fallback-author">{authors}</span>
                </div>
              </div>
            )}
          </div>

          <div className="modal-details-column">
            <p className="modal-kicker">
              <span className="book-meta-numeric">{publishYear}</span>
              <span className="meta-separator" aria-hidden="true">
                ·
              </span>
              <span className="book-meta-numeric">{editionLabel}</span>
            </p>

            <h2 id="book-modal-title" className="modal-title">
              {title}
            </h2>
            <p className="modal-author">By {authors}</p>

            <dl className="modal-spec-list">
              <div className="modal-spec-item">
                <dt>First Published</dt>
                <dd className="book-meta-numeric">{publishYear}</dd>
              </div>
              <div className="modal-spec-item">
                <dt>Publishers</dt>
                <dd>{publishers}</dd>
              </div>
              <div className="modal-spec-item">
                <dt>Catalog Record</dt>
                <dd className="book-meta-numeric">{book.key || 'OpenLibrary Work'}</dd>
              </div>
              {subjects.length > 0 && (
                <div className="modal-spec-item">
                  <dt>Subjects</dt>
                  <dd>{subjects.join(' · ')}</dd>
                </div>
              )}
            </dl>

            <div className="modal-actions">
              <a
                href={openLibraryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>View on OpenLibrary</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('idle');
  const [books, setBooks] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedBook, setSelectedBook] = useState(null);

  const searchInputRef = useRef(null);
  const resultsAnchorRef = useRef(null);
  const lastCompletedFetchRef = useRef({ query: '', retryCount: -1 });
  const requestIdRef = useRef(0);

  // Debounce raw user input by 500ms before triggering OpenLibrary API calls
  const debouncedQuery = useDebounce(query, 500);

  // If the input is cleared or whitespace-only, immediately normalize to empty string
  // so in-flight requests abort and the UI resets cleanly to the idle state.
  const activeQuery = query.trim() === '' ? '' : debouncedQuery.trim();

  useEffect(() => {
    if (!activeQuery) {
      lastCompletedFetchRef.current = { query: '', retryCount: -1 };
      setStatus('idle');
      setBooks([]);
      setTotalResults(0);
      setErrorMessage('');
      return undefined;
    }

    // Prevent redundant duplicate requests for the same normalized query unless retrying
    if (
      lastCompletedFetchRef.current.query === activeQuery &&
      lastCompletedFetchRef.current.retryCount === retryCount
    ) {
      return undefined;
    }

    const controller = new AbortController();
    const currentRequestId = requestIdRef.current + 1;
    requestIdRef.current = currentRequestId;
    let isActive = true;

    async function fetchBooks() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const endpoint = `https://openlibrary.org/search.json?q=${encodeURIComponent(
          activeQuery
        )}&limit=20`;

        const response = await fetch(endpoint, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `OpenLibrary returned HTTP ${response.status}. Please try again in a moment.`
          );
        }

        const data = await response.json();

        // Guard against stale responses overwriting newer queries or unmounted state
        if (!isActive || currentRequestId !== requestIdRef.current) {
          return;
        }

        const docs = Array.isArray(data.docs) ? data.docs.slice(0, 20) : [];
        const foundCount =
          typeof data.numFound === 'number' ? data.numFound : docs.length;

        lastCompletedFetchRef.current = { query: activeQuery, retryCount };

        if (docs.length === 0) {
          setBooks([]);
          setTotalResults(0);
          setStatus('empty');
        } else {
          setBooks(docs);
          setTotalResults(foundCount);
          setStatus('success');
        }
      } catch (error) {
        // Explicitly ignore AbortError caused by rapid typing, clearing, or unmount
        if (error && error.name === 'AbortError') {
          return;
        }

        if (!isActive || currentRequestId !== requestIdRef.current) {
          return;
        }

        lastCompletedFetchRef.current = { query: '', retryCount: -1 };
        setBooks([]);
        setTotalResults(0);
        setErrorMessage(
          error instanceof Error && error.message
            ? error.message
            : 'Unable to connect to OpenLibrary. Please check your connection and try again.'
        );
        setStatus('error');
      }
    }

    fetchBooks();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [activeQuery, retryCount]);

  const handleClearSearch = () => {
    setQuery('');
    setSelectedBook(null);
    lastCompletedFetchRef.current = { query: '', retryCount: -1 };
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleRetry = () => {
    lastCompletedFetchRef.current = { query: '', retryCount: -1 };
    setRetryCount((prev) => prev + 1);
  };

  const handleSelectSuggestion = (term) => {
    setActiveSection('home');
    setQuery(term);
    if (resultsAnchorRef.current) {
      resultsAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFocusSearch = () => {
    setActiveSection('home');
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      if (searchInputRef.current) {
        searchInputRef.current.focus();
      }
    }, 180);
  };

  const isTypingPending =
    query.trim().length > 0 && query.trim() !== debouncedQuery.trim();

  return (
    <div className="app-shell">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onFocusSearch={handleFocusSearch}
      />

      <main className="app-main">
        <section id="home" className="hero-section">
          <div className="container hero-container">
            <h1 className="hero-heading">Discover Your Next Read</h1>
            <p className="hero-subtitle">
              Explore millions of books, discover new authors, and find your next favorite
              story.
            </p>

            <SearchBar
              value={query}
              onChange={setQuery}
              onClear={handleClearSearch}
              isLoading={status === 'loading'}
              inputRef={searchInputRef}
            />
          </div>
        </section>

        <section
          ref={resultsAnchorRef}
          className="results-section"
          aria-label="Search results"
        >
          <div className="container">
            {status === 'loading' && (
              <>
                <div className="results-toolbar">
                  <div className="results-summary">
                    <h2 className="results-heading">
                      Searching for &ldquo;{activeQuery}&rdquo;
                    </h2>
                    <p className="results-count">Querying OpenLibrary catalog...</p>
                  </div>
                </div>
                <LoadingSkeleton count={6} />
              </>
            )}

            {status === 'success' && (
              <>
                <div className="results-toolbar">
                  <div className="results-summary">
                    <h2 className="results-heading">
                      Results for &ldquo;{activeQuery}&rdquo;
                    </h2>
                    <p className="results-count">
                      <span className="book-meta-numeric">
                        {totalResults.toLocaleString()}
                      </span>{' '}
                      {totalResults === 1 ? 'result' : 'results'} found
                      <span className="meta-separator" aria-hidden="true">
                        ·
                      </span>
                      Showing top{' '}
                      <span className="book-meta-numeric">{books.length}</span>
                      {isTypingPending && (
                        <>
                          <span className="meta-separator" aria-hidden="true">
                            ·
                          </span>
                          <span>Updating...</span>
                        </>
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    className="results-reset-link"
                    onClick={handleClearSearch}
                  >
                    Clear results
                  </button>
                </div>

                <div className="books-grid">
                  {books.map((book, index) => (
                    <BookCard
                      key={book.key || `${book.title || 'book'}-${index}`}
                      book={book}
                      onSelect={setSelectedBook}
                    />
                  ))}
                </div>
              </>
            )}

            {status === 'empty' && (
              <EmptyState
                variant="empty"
                query={activeQuery}
                onSelectSuggestion={handleSelectSuggestion}
                onResetSearch={handleClearSearch}
              />
            )}

            {status === 'error' && (
              <EmptyState
                variant="error"
                query={activeQuery}
                errorMessage={errorMessage}
                onResetSearch={handleClearSearch}
                onRetry={handleRetry}
              />
            )}

            {status === 'idle' && (
              <EmptyState
                variant="idle"
                onSelectSuggestion={handleSelectSuggestion}
              />
            )}
          </div>
        </section>

        <section id="discover" className="discover-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-heading">Discover by Subject</h2>
              <p className="section-subtitle">
                Select a curated subject below to query live titles and editions directly from
                OpenLibrary.
              </p>
            </div>

            <div className="discover-grid">
              {DISCOVER_TOPICS.map((topic) => (
                <button
                  key={topic.title}
                  type="button"
                  className="discover-card"
                  onClick={() => handleSelectSuggestion(topic.query)}
                >
                  <span className="discover-card-title">{topic.title}</span>
                  <span className="discover-card-desc">{topic.description}</span>
                  <span className="discover-card-action">
                    Explore titles
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-heading">About BOOKFINDER</h2>
              <p className="section-subtitle">
                Built for fast, distraction-free book discovery across millions of public
                bibliographic records.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-item">
                <h3 className="about-item-title">Debounced Live Search</h3>
                <p className="about-item-body">
                  Queries run automatically 500ms after you pause typing, avoiding unnecessary
                  network requests while keeping discovery fluid and immediate.
                </p>
              </div>
              <div className="about-item">
                <h3 className="about-item-title">Race-Condition Safe Fetching</h3>
                <p className="about-item-body">
                  Every search uses native AbortController cancellation so outdated requests
                  never overwrite your latest query results.
                </p>
              </div>
              <div className="about-item">
                <h3 className="about-item-title">OpenLibrary Catalog</h3>
                <p className="about-item-body">
                  All book titles, authors, publishers, edition counts, and cover artwork are
                  retrieved live from the Internet Archive&apos;s OpenLibrary REST API.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-brand">BOOKFINDER</p>
          <p className="footer-note">
            Bibliographic data and covers provided by{' '}
            <a
              href="https://openlibrary.org"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              OpenLibrary.org
            </a>
          </p>
        </div>
      </footer>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}
