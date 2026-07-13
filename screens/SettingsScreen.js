import React, { useContext } from 'react';
import { View, Text, Switch, StyleSheet, SafeAreaView } from 'react-native';
import { ThemeContext } from '../utils/ThemeContext';

export default function SettingsScreen() {
  const { isDark, setIsDark, theme } = useContext(ThemeContext);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>⚙️ Ajustes</Text>

      <View style={[styles.row, { backgroundColor: theme.card }]}>
        <Text style={[styles.label, { color: theme.text }]}>Modo oscuro</Text>
        <Switch value={isDark} onValueChange={(val) => setIsDark(val)} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    marginBottom: 16
  },
  label: { fontSize: 16 }
});