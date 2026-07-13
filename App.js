import React from 'react';
import AppNavigator from './AppNavigator';
import { ThemeContext } from './utils/ThemeContext';

const theme = {
  background: '#1e1e1e',
  text: '#fff',
  buttonBackground: '#4caf50',
  buttonText: '#fff',
  outline: '#aaa'
};

export default function App() {
  return (
    <ThemeContext.Provider value={{ theme }}>
      <AppNavigator />
    </ThemeContext.Provider>
  );
}
