import { useEffect, useState } from 'react';

const FALLBACK_THEMES = [
  'cover-theme-navy',
  'cover-theme-royal',
  'cover-theme-slate',
  'cover-theme-cyan',
];

function getFallbackTheme(title) {
  let hash = 0;
  for (let i = 0; i < title.length; i += 1) {
    hash = (hash * 31 + title.charCodeAt(i)) % FALLBACK_THEMES.length;
  }
  return FALLBACK_THEMES[Math.abs(hash) % FALLBACK_THEMES.length];
}

function formatAuthors(authorList) {
  if (!Array.isArray(authorList) || authorList.length === 0) {
    return 'Unknown Author';
  }
  if (authorList.length === 1) {
    return authorList[0];
  }
  if (authorList.length === 2) {
    return `${authorList[0]} & ${authorList[1]}`;
  }
  return `${authorList[0]} + ${authorList.length - 1} more`;
}

function formatPublisher(publisherList) {
  if (!Array.isArray(publisherList) || publisherList.length === 0) {
    return 'Publisher unavailable';
  }
  const primary = publisherList.find(
    (entry) => typeof entry === 'string' && entry.trim().length > 0
  );
  return primary ? primary.trim() : 'Publisher unavailable';
}

function formatEditions(editionCount) {
  if (typeof editionCount !== 'number' || Number.isNaN(editionCount) || editionCount <= 0) {
    return 'Editions N/A';
  }
  return `${editionCount.toLocaleString()} ${editionCount === 1 ? 'edition' : 'editions'}`;
}

export default function BookCard({ book, onSelect }) {
  const title = book.title?.trim() || 'Untitled Book';
  const author = formatAuthors(book.author_name);
  const publishYear = book.first_publish_year
    ? String(book.first_publish_year)
    : 'Year N/A';
  const publisher = formatPublisher(book.publisher);
  const editions = formatEditions(book.edition_count);
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;

  const [imageState, setImageState] = useState(coverUrl ? 'loading' : 'fallback');

  useEffect(() => {
    setImageState(coverUrl ? 'loading' : 'fallback');
  }, [coverUrl]);

  const handleImageLoad = (event) => {
    // OpenLibrary occasionally returns a 1x1 transparent pixel instead of a 404.
    if (event.currentTarget.naturalWidth <= 1 || event.currentTarget.naturalHeight <= 1) {
      setImageState('fallback');
      return;
    }
    setImageState('loaded');
  };

  const handleImageError = () => {
    setImageState('fallback');
  };

  const fallbackThemeClass = getFallbackTheme(title);

  return (
    <article className="book-card">
      <button
        type="button"
        className="book-card-trigger"
        onClick={() => onSelect(book)}
        aria-label={`View details for ${title} by ${author}`}
      >
        <div className="book-cover-stage">
          {coverUrl && imageState !== 'fallback' ? (
            <div className="book-cover-frame">
              {imageState === 'loading' && (
                <div className="book-cover-shimmer" aria-hidden="true" />
              )}
              <img
                src={coverUrl}
                alt={`Book cover of ${title}`}
                className={`book-cover-image${imageState === 'loaded' ? ' is-loaded' : ''}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onLoad={handleImageLoad}
                onError={handleImageError}
              />
            </div>
          ) : (
            <div className={`book-cover-fallback ${fallbackThemeClass}`} aria-hidden="true">
              <div className="cover-spine" />
              <div className="cover-fallback-content">
                <svg
                  className="cover-fallback-icon"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span className="cover-fallback-title">{title}</span>
                <span className="cover-fallback-author">{author}</span>
              </div>
            </div>
          )}
        </div>

        <div className="book-card-body">
          <div className="book-meta-row">
            <span className="book-meta-numeric">{publishYear}</span>
            <span className="meta-separator" aria-hidden="true">
              ·
            </span>
            <span className="book-meta-numeric">{editions}</span>
          </div>

          <h3 className="book-title" title={title}>
            {title}
          </h3>

          <p className="book-author" title={author}>
            {author}
          </p>

          <div className="book-publisher-row">
            <span className="book-publisher-label">Publisher</span>
            <span className="book-publisher-value" title={publisher}>
              {publisher}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
