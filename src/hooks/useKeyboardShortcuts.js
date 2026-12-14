import { useEffect } from 'react';

function normalizeHandlers(handlers) {
  if (!handlers) return [];
  if (Array.isArray(handlers)) return handlers;

  return Object.entries(handlers).map(([combo, handler]) => {
    const lower = combo.toLowerCase();
    const parts = lower.split('+');
    const key = parts[parts.length - 1];
    const ctrlOrMeta = parts.includes('ctrl') || parts.includes('meta') || parts.includes('cmd');
    const shift = parts.includes('shift');
    const ignoreInInputs = !ctrlOrMeta && key !== 'escape';

    return { key, ctrlOrMeta, shift, ignoreInInputs, handler };
  });
}

export function useKeyboardShortcuts(handlers) {
  useEffect(() => {
    const normalized = normalizeHandlers(handlers);

    const onKeyDown = (event) => {
      const targetTag = event.target?.tagName?.toLowerCase();
      const isTypingField =
        targetTag === 'input' ||
        targetTag === 'textarea' ||
        targetTag === 'select' ||
        event.target?.isContentEditable;

      for (const item of normalized) {
        if (!item || typeof item.handler !== 'function') continue;

        const matchesKey = event.key.toLowerCase() === item.key.toLowerCase();
        const matchesMeta = item.ctrlOrMeta
          ? event.ctrlKey || event.metaKey
          : !event.ctrlKey && !event.metaKey;
        const matchesShift = item.shift ? event.shiftKey : true;

        if (item.ignoreInInputs && isTypingField) continue;

        if (matchesKey && matchesMeta && matchesShift) {
          event.preventDefault();
          item.handler(event);
          break;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers]);
}
