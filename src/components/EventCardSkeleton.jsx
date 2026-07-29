export default function EventCardSkeleton() {
  return (
    <div className="card skeleton-card" aria-hidden="true">
      <div className="skeleton-block card-media-skeleton"></div>
      <div className="card-body">
        <div className="skeleton-block skeleton-line" style={{ width: "40%" }}></div>
        <div className="skeleton-block skeleton-line" style={{ width: "85%", height: 18 }}></div>
        <div className="skeleton-block skeleton-line" style={{ width: "55%" }}></div>
      </div>
    </div>
  );
}

export function EventCardSkeletonGrid({ count = 4 }) {
  return (
    <div className="grid cols-4">
      {Array.from({ length: count }).map((_, i) => <EventCardSkeleton key={i} />)}
    </div>
  );
}
