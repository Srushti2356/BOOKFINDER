const SKELETON_ITEMS = [0, 1, 2, 3, 4, 5];

export default function LoadingSkeleton({ count = 6 }) {
  const items = count === 6 ? SKELETON_ITEMS : Array.from({ length: count }, (_, idx) => idx);

  return (
    <div
      className="books-grid"
      role="status"
      aria-live="polite"
      aria-label="Searching OpenLibrary books"
    >
      {items.map((item) => (
        <div key={item} className="skeleton-card" aria-hidden="true">
          <div className="skeleton-cover-stage">
            <div className="skeleton-cover shimmer-block" />
          </div>
          <div className="skeleton-body">
            <div className="skeleton-meta-row">
              <div className="skeleton-line skeleton-line-short shimmer-block" />
              <div className="skeleton-line skeleton-line-short shimmer-block" />
            </div>
            <div className="skeleton-line skeleton-line-title shimmer-block" />
            <div className="skeleton-line skeleton-line-title-second shimmer-block" />
            <div className="skeleton-line skeleton-line-author shimmer-block" />
            <div className="skeleton-footer">
              <div className="skeleton-line skeleton-line-publisher shimmer-block" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
