import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemeContext } from '../utils/ThemeContext';

const players = [
  { id: '1', name: 'Daniel', ranking: 1280 },
  { id: '2', name: 'Camila', ranking: 1350 },
  { id: '3', name: 'Luis', ranking: 1225 }
];

export default function MultiplayerScreen() {
  const { theme } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>♟️ Multijugador</Text>
      <FlatList
        data={players}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
            <Text style={[styles.ranking, { color: theme.text }]}>Ranking: {item.ranking}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 16, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '600' },
  ranking: { fontSize: 14 }
});