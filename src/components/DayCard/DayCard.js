import { formatDuration, formatDate } from '../../utils';
import styles from './DayCard.module.scss';

export default function DayCard({
  date,
  isToday,
  isFuture,
  sessions,
  inputValue,
  hasError,
  onAdd,
  onRemove,
  onInputChange,
}) {
  const dayTotal = sessions.reduce((a, b) => a + b, 0);

  const cardClass = [
    styles.card,
    sessions.length > 0 ? styles.hasData : '',
    isToday ? styles.isToday : '',
    isFuture ? styles.isFuture : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClass}>
      <div className={styles.header}>
        <span className={styles.dateLabel}>
          {formatDate(date)}
          {isToday && <span className={styles.todayBadge}>today</span>}
        </span>
        {dayTotal > 0 && (
          <span className={styles.dayTotal}>{formatDuration(dayTotal)}</span>
        )}
      </div>

      {sessions.length > 0 && (
        <div className={styles.sessionList}>
          {sessions.map((mins, i) => (
            <span key={i} className={styles.chip}>
              {formatDuration(mins)}
              <button
                className={styles.removeBtn}
                onClick={() => onRemove(i)}
                aria-label="Remove session"
              >×</button>
            </span>
          ))}
        </div>
      )}

      {!isFuture && (
        <>
          <div className={styles.addRow}>
            <input
              className={`${styles.input}${hasError ? ` ${styles.error}` : ''}`}
              type="text"
              placeholder="45  ·  1:30  ·  1.5  ·  1h 30m"
              value={inputValue}
              onChange={e => onInputChange(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && onAdd()}
            />
            <button className={styles.addBtn} onClick={onAdd}>Add</button>
          </div>
          {hasError && (
            <p className={styles.inputError}>
              Enter a valid duration (e.g. 45, 1:30, 1.5, 1h 30m)
            </p>
          )}
        </>
      )}
    </div>
  );
}
