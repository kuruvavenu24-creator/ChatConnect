import { useEffect, useRef } from 'react';

const EMOJI_PALETTE = [
  '👍', '❤️', '😂', '🎉', '🚀', '🔥',
  '👏', '✨', '💯', '🙌', '😮', '💡',
  '✅', '👀', '😎', '🤝', '💬', '⭐',
];

export function EmojiPicker({ isOpen, onSelect, onClose, label = 'Emoji picker' }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose?.();
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('mousedown', handleDown);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleDown);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div ref={panelRef} className="emoji-picker-panel" role="dialog" aria-label={label}>
      {EMOJI_PALETTE.map((emoji) => (
        <button
          key={emoji}
          type="button"
          className="emoji-btn"
          onClick={() => onSelect?.(emoji)}
          aria-label={`Select emoji ${emoji}`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
