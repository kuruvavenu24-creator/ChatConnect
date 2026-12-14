export function StatusBadge({ status = 'offline', showLabel = true }) {
  const normalized = status === 'online' ? 'online' : status === 'away' ? 'away' : status === 'busy' ? 'busy' : 'offline';
  const labelMap = {
    online: 'Online',
    away: 'Away',
    busy: 'Busy',
    offline: 'Offline',
  };

  return (
    <data value={normalized} className={`status-indicator status-${normalized}`}>
      <span aria-hidden="true">&#9679;</span>
      {showLabel ? ` ${labelMap[normalized]}` : null}
    </data>
  );
}
