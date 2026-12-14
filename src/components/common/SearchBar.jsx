import { Search, X } from 'lucide-react';

export function SearchBar({
  id,
  value,
  onChange,
  placeholder = 'Search…',
  label = 'Search',
  onClear,
  className = '',
  autoFocus = false,
}) {
  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      onChange?.('');
    }
  };

  return (
    <div className={`search-bar ${className}`.trim()} role="search">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <span className="search-bar-icon" aria-hidden="true">
        <Search size={16} />
      </span>
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(event) => onChange?.(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && value) {
            event.preventDefault();
            handleClear();
          }
        }}
        placeholder={placeholder}
      />
      {value && (
        <button
          type="button"
          className="search-clear-btn"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
