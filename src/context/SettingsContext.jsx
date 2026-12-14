import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SETTINGS } from '../data/mockData';
import { storageService } from '../services/storageService';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => storageService.getSettings());

  useEffect(() => {
    storageService.saveSettings(settings);

    const root = document.documentElement;
    root.dataset.density = settings.appearance.density;
    root.dataset.glow = settings.appearance.cyanGlowIntensity;
    root.dataset.reducedMotion = String(settings.appearance.reducedMotion);
    root.dataset.highContrast = String(settings.accessibility.highContrastBorders);
    root.dataset.largeFocus = String(settings.accessibility.largerFocusRing);
    root.dataset.chatFont = settings.chat.fontSize;
  }, [settings]);

  const updateSettingsSection = useCallback((section, partial) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...partial,
      },
    }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    storageService.saveSettings(DEFAULT_SETTINGS);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettingsSection, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
