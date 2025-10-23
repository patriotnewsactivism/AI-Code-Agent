import { useEffect, useCallback } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  const handleKeyDown = useCallback((event) => {
    const key = event.key.toLowerCase();
    const ctrl = event.ctrlKey || event.metaKey;
    const shift = event.shiftKey;
    const alt = event.altKey;

    // Build the key combination string
    const parts = [];
    if (ctrl) parts.push('ctrl');
    if (shift) parts.push('shift');
    if (alt) parts.push('alt');
    parts.push(key);
    const combination = parts.join('+');

    // Find matching shortcut
    const shortcut = shortcuts.find(s => {
      if (Array.isArray(s.combination)) {
        return s.combination.includes(combination);
      }
      return s.combination === combination;
    });

    if (shortcut) {
      event.preventDefault();
      event.stopPropagation();
      shortcut.action(event);
    }
  }, [shortcuts]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};

// Predefined shortcut combinations
export const SHORTCUTS = {
  SAVE: 'ctrl+s',
  COPY: 'ctrl+c',
  PASTE: 'ctrl+v',
  CUT: 'ctrl+x',
  UNDO: 'ctrl+z',
  REDO: 'ctrl+y',
  FIND: 'ctrl+f',
  REPLACE: 'ctrl+h',
  RUN: 'ctrl+enter',
  NEW_FILE: 'ctrl+n',
  OPEN_FILE: 'ctrl+o',
  TOGGLE_PREVIEW: 'ctrl+p',
  TOGGLE_DARK_MODE: 'ctrl+d',
  FOCUS_EDITOR: 'ctrl+1',
  FOCUS_FILES: 'ctrl+2',
  FOCUS_AGENT: 'ctrl+3',
  FOCUS_PREVIEW: 'ctrl+4',
  TOGGLE_SETTINGS: 'ctrl+,',
  EXPORT_PROJECT: 'ctrl+e',
  IMPORT_PROJECT: 'ctrl+i',
  REFRESH_PREVIEW: 'f5',
  FORCE_REFRESH: 'ctrl+f5',
};

export default useKeyboardShortcuts;