export default function SearchBar({
  value,
  onChange,
  onClear,
  isLoading,
  inputRef,
}) {
  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && value) {
      event.preventDefault();
      onClear();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="search-wrapper">
      <form
        className="search-form"
        role="search"
        aria-label="Search OpenLibrary books"
        onSubmit={handleSubmit}
      >
        <span className="search-icon" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>

        <input
          ref={inputRef}
          id="book-search-input"
          type="search"
          className="search-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search books, authors, or keywords..."
          autoComplete="off"
          spellCheck="false"
          aria-label="Search books, authors, or keywords"
        />

        {isLoading && (
          <span
            className="search-spinner"
            role="status"
            aria-label="Loading search results"
          />
        )}

        {value.length > 0 && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClear}
            aria-label="Clear search"
            title="Clear search"
          >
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span className="search-clear-label">Clear</span>
          </button>
        )}
      </form>

      <p className="search-attribution">
        Live results sourced from{' '}
        <a
          href="https://openlibrary.org"
          target="_blank"
          rel="noopener noreferrer"
          className="search-attribution-link"
        >
          OpenLibrary
        </a>
        <span className="meta-separator" aria-hidden="true">
          ·
        </span>
        <span>Updates automatically as you type</span>
      </p>
    </div>
  );
}
