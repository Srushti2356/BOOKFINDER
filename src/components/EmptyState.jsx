const POPULAR_SEARCHES = [
  'Dune',
  'Agatha Christie',
  'Atomic Habits',
  'The Design of Everyday Things',
  'Octavia Butler',
  'Sapiens',
];

export default function EmptyState({
  variant = 'idle',
  query = '',
  errorMessage = '',
  onSelectSuggestion,
  onResetSearch,
  onRetry,
}) {
  if (variant === 'error') {
    return (
      <section className="state-panel state-panel-error" role="alert" aria-live="assertive">
        <div className="state-icon state-icon-error" aria-hidden="true">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h2 className="state-heading">Unable to load books right now</h2>
        <p className="state-description">
          {errorMessage ||
            'A network issue interrupted your search request to OpenLibrary. Please check your connection and try again.'}
        </p>

        <div className="state-actions">
          <button type="button" className="btn-primary" onClick={onRetry}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <polyline points="21 3 21 9 15 9" />
            </svg>
            <span>Retry Search</span>
          </button>

          <button type="button" className="btn-secondary" onClick={onResetSearch}>
            Clear Query
          </button>
        </div>
      </section>
    );
  }

  if (variant === 'empty') {
    return (
      <section className="state-panel" aria-live="polite">
        <div className="state-icon" aria-hidden="true">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </div>

        <h2 className="state-heading">No books found</h2>
        <p className="state-description">
          We couldn&apos;t find any titles matching{' '}
          <strong className="state-query-emphasis">&ldquo;{query}&rdquo;</strong> in the
          OpenLibrary catalog. Check your spelling or try a broader author name or keyword.
        </p>

        <div className="state-actions">
          <button type="button" className="btn-primary" onClick={onResetSearch}>
            Try Another Search
          </button>
        </div>

        <div className="suggestion-block">
          <p className="suggestion-label">Popular searches to try</p>
          <div className="suggestion-list">
            {POPULAR_SEARCHES.slice(0, 4).map((term) => (
              <button
                key={term}
                type="button"
                className="suggestion-btn"
                onClick={() => onSelectSuggestion(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="state-panel state-panel-idle" aria-label="Search welcome">
      <div className="state-icon state-icon-brand" aria-hidden="true">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      </div>

      <h2 className="state-heading">Begin your next literary search</h2>
      <p className="state-description">
        Type any book title, author name, or subject above. BOOKFINDER queries millions of
        editions from the OpenLibrary catalog in real time as you pause typing.
      </p>

      <div className="suggestion-block">
        <p className="suggestion-label">Suggested searches</p>
        <div className="suggestion-list">
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className="suggestion-btn"
              onClick={() => onSelectSuggestion(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
