import React from 'react';

function formatTimestamp(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

export default function BMIHistory({ history, onClearHistory }) {
  return (
    <section className="card history-card" aria-labelledby="history-heading">
      <div className="card-header-row">
        <div>
          <h2 id="history-heading" className="card-title">
            Recent Calculations
          </h2>
          <p className="card-caption">
            Saved locally in your browser so you can track changes over time.
          </p>
        </div>

        {history.length > 0 && (
          <button type="button" className="btn btn-ghost" onClick={onClearHistory}>
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="history-empty">
          <p>No calculations recorded yet. Your recent BMI entries will appear here.</p>
        </div>
      ) : (
        <ul className="history-list">
          {history.map((entry) => (
            <li key={entry.id} className="history-item">
              <div className="history-main">
                <span
                  className="history-bmi"
                  style={{ color: entry.categoryColor }}
                >
                  {entry.bmi.toFixed(1)}
                </span>
                <div className="history-meta">
                  <div className="history-top-line">
                    <span
                      className="history-badge"
                      style={{
                        color: entry.categoryColor,
                        backgroundColor: entry.categoryBg,
                      }}
                    >
                      {entry.categoryLabel}
                    </span>
                    <span className="history-measurements">
                      {entry.weightDisplay} · {entry.heightDisplay}
                    </span>
                  </div>
                  <span className="history-subline">
                    {formatTimestamp(entry.calculatedAt)}
                    {entry.age ? ` · Age ${entry.age}` : ''}
                    {entry.gender ? ` · ${entry.gender}` : ''}
                  </span>
                </div>
              </div>
              <div className="history-healthy">
                <span className="history-healthy-label">Target</span>
                <span className="history-healthy-val">{entry.healthyRangeText}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
