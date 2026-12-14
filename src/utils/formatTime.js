export function getDateKey(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'unknown';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatTimeOnly(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function formatFullTimestamp(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function formatRelativeDateTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const now = new Date();
  const todayKey = getDateKey(now.toISOString());
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday.toISOString());
  const targetKey = getDateKey(isoString);
  const timePart = formatTimeOnly(isoString);

  if (targetKey === todayKey) return `Today, ${timePart}`;
  if (targetKey === yesterdayKey) return `Yesterday, ${timePart}`;
  const datePart = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  return `${datePart}, ${timePart}`;
}

export function formatDateSeparator(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Messages';
  const now = new Date();
  const todayKey = getDateKey(now.toISOString());
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday.toISOString());
  const targetKey = getDateKey(isoString);

  const formatted = date.toLocaleDateString([], {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  if (targetKey === todayKey) return `Today — ${formatted}`;
  if (targetKey === yesterdayKey) return `Yesterday — ${formatted}`;
  return formatted;
}
