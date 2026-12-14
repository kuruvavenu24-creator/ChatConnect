import { useEffect } from 'react';

export function useKeyboardShortcuts(handlers = []) {
  useEffect(() => {
    const onKeyDown = (event) => {
      for (const item of handlers) {
        if (!item || typeof item.handler !== 'function') continue;
        const matchesKey = event.key.toLowerCase() === item.key.toLowerCase();
        const matchesMeta = item.ctrlOrMeta ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
        const matchesShift = item.shift ? event.shiftKey : true;

        const targetTag = event.target?.tagName?.toLowerCase();
        const isTypingField = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select';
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
