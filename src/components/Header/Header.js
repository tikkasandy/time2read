import { formatDuration } from '../../utils';
import s from './Header.module.scss';

export default function Header({
  totalMinutes,
  avgMinutes,
  daysUpToToday,
  unloggedDays,
  numDays,
  setNumDays,
  startDate,
  setStartDate,
  dark,
  setDark,
}) {
  return (
    <header className={s.header}>
      <div className={s.inner}>

        <div className={s.top}>
          <h1 className={s.logo}>time2read</h1>
          <div className={s.summaryBar}>
            <div className={`${s.stat} ${s.highlight}`}>
              <span className={s.value}>
                {totalMinutes > 0 ? formatDuration(totalMinutes) : '—'}
              </span>
              <span className={s.label}>total</span>
            </div>
            <div className={s.divider} />
            <div className={s.stat}>
              <span className={s.value}>
                {daysUpToToday > 0 ? formatDuration(avgMinutes) : '—'}
              </span>
              <span className={s.label}>avg / day</span>
            </div>
            <div className={s.divider} />
            <div className={s.stat}>
              <span className={s.value}>{unloggedDays}</span>
              <span className={s.label}>unlogged</span>
            </div>
          </div>
        </div>

        <div className={s.controls}>
          <div className={s.controlGroup}>
            <span className={s.controlLabel}>Days</span>
            <input
              className={s.daysInput}
              type="number"
              min="1"
              max="365"
              value={numDays}
              onChange={e => setNumDays(parseInt(e.target.value) || 1)}
            />
          </div>

          <div className={s.controlGroup}>
            <span className={s.controlLabel}>From</span>
            <input
              className={s.dateInput}
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
          </div>

          <button
            className={s.themeToggle}
            onClick={() => setDark(d => !d)}
            aria-label="Toggle dark mode"
          >
            {dark ? '☀' : '☽'}
          </button>
        </div>

      </div>
    </header>
  );
}
