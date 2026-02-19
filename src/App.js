import { useState, useEffect } from 'react';
import { parseMinutes, toLocalISO, getDates, load } from './utils';
import Header from './components/Header/Header';
import DayCard from './components/DayCard/DayCard';
import styles from './App.module.scss';

export default function App() {
  const [numDays, setNumDays] = useState(() => load('t2r_numDays', 7));
  const [startDate, setStartDate] = useState(() => load('t2r_startDate', toLocalISO(new Date())));
  const [sessions, setSessions] = useState(() => load('t2r_sessions', {}));
  const [dark, setDark] = useState(() => load('t2r_dark', false));
  const [inputs, setInputs] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => { localStorage.setItem('t2r_numDays', JSON.stringify(numDays)); }, [numDays]);
  useEffect(() => { localStorage.setItem('t2r_startDate', JSON.stringify(startDate)); }, [startDate]);
  useEffect(() => { localStorage.setItem('t2r_sessions', JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { localStorage.setItem('t2r_dark', JSON.stringify(dark)); }, [dark]);

  function addSession(date) {
    const raw = inputs[date] || '';
    const mins = parseMinutes(raw);
    if (!mins || mins <= 0) {
      setErrors(prev => ({ ...prev, [date]: true }));
      return;
    }
    setErrors(prev => ({ ...prev, [date]: false }));
    setSessions(prev => ({ ...prev, [date]: [...(prev[date] || []), mins] }));
    setInputs(prev => ({ ...prev, [date]: '' }));
  }

  function removeSession(date, index) {
    setSessions(prev => ({
      ...prev,
      [date]: prev[date].filter((_, i) => i !== index),
    }));
  }

  const today = toLocalISO(new Date());
  const days = getDates(startDate, numDays);
  const totalMinutes = days.flatMap(d => sessions[d] || []).reduce((a, b) => a + b, 0);
  const daysUpToToday = days.filter(d => d <= today).length;
  const unloggedDays = days.filter(d => d <= today && (sessions[d] || []).length === 0).length;
  const avgMinutes = daysUpToToday > 0 ? Math.round(totalMinutes / daysUpToToday) : 0;

  return (
    <div className={`${styles.app}${dark ? ` ${styles.dark}` : ''}`}>
      <Header
        totalMinutes={totalMinutes}
        avgMinutes={avgMinutes}
        daysUpToToday={daysUpToToday}
        unloggedDays={unloggedDays}
        numDays={numDays}
        setNumDays={setNumDays}
        startDate={startDate}
        setStartDate={setStartDate}
        dark={dark}
        setDark={setDark}
      />
      <main className={styles.main}>
        {days.map(date => (
          <DayCard
            key={date}
            date={date}
            isToday={date === today}
            isFuture={date > today}
            sessions={sessions[date] || []}
            inputValue={inputs[date] || ''}
            hasError={!!errors[date]}
            onAdd={() => addSession(date)}
            onRemove={(i) => removeSession(date, i)}
            onInputChange={val => {
              setInputs(prev => ({ ...prev, [date]: val }));
              if (errors[date]) setErrors(prev => ({ ...prev, [date]: false }));
            }}
          />
        ))}
      </main>
    </div>
  );
}
