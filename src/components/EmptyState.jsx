export default function EmptyState({ icon = "🪹", title, message, actionLabel, onAction, actionHref }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && actionHref && (
        <a href={actionHref} className="btn btn-primary">{actionLabel}</a>
      )}
      {actionLabel && onAction && !actionHref && (
        <button className="btn btn-primary" onClick={onAction}>{actionLabel}</button>
      )}
    </div>
  );
}
