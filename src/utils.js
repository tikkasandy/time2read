export function parseMinutes(input) {
  const s = input.trim().toLowerCase();
  const colonMatch = s.match(/^(\d+):(\d{1,2})$/);
  if (colonMatch) return parseInt(colonMatch[1]) * 60 + parseInt(colonMatch[2]);
  const decimalMatch = s.match(/^(\d+)[.,](\d+)$/);
  if (decimalMatch) return Math.round(parseFloat(`${decimalMatch[1]}.${decimalMatch[2]}`) * 60);
  const hmMatch = s.match(/^(?:(\d+)h\s*)?(\d+)m?$/);
  if (hmMatch) return (parseInt(hmMatch[1] || 0) * 60) + parseInt(hmMatch[2]);
  const hOnly = s.match(/^(\d+)h$/);
  if (hOnly) return parseInt(hOnly[1]) * 60;
  return null;
}

export function formatDuration(totalMinutes) {
  if (!totalMinutes || totalMinutes <= 0) return '0m';
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function toLocalISO(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDates(startDate, numDays) {
  const [y, m, d] = startDate.split('-').map(Number);
  return Array.from({ length: numDays }, (_, i) => toLocalISO(new Date(y, m - 1, d + i)));
}

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
