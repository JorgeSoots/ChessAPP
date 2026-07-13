import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightTheme, darkTheme } from './Theme';

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const stored = await AsyncStorage.getItem('themePreference');
        if (stored !== null) setIsDark(stored === 'dark');
      } catch (e) {
        console.warn('Error cargando el tema guardado');
      } finally {
        setLoading(false);
      }
    };
    loadTheme();
  }, []);

  const changeTheme = async (value) => {
    setIsDark(value);
    try {
      await AsyncStorage.setItem('themePreference', value ? 'dark' : 'light');
    } catch (e) {
      console.warn('No se pudo guardar la preferencia');
    }
  };

  const theme = isDark ? darkTheme : lightTheme;

  if (loading) return null; // puedes mostrar una pantalla de carga opcional

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark: changeTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}