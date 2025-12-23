import { useState, useEffect } from "react";

const DEFAULT_SETTINGS = {
  size: 4,
  difficulty: "normal",
};

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  return {
    settings,
    setSettings,
  };
}
