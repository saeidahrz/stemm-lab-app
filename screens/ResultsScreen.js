import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ResultsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activity Results</Text>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Reaction Board Challenge</Text>
        <Text>Best Time: 0.42 seconds</Text>
        <Text>Attempts: 3</Text>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Earthquake Challenge</Text>
        <Text>Stability Score: 82%</Text>
        <Text>Attempts: 2</Text>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Sound Hunter</Text>
        <Text>Highest Sound: 78 dB</Text>
        <Text>Locations Recorded: 3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F5F7FA' },
  title: { fontSize: 28, fontWeight: 'bold', marginTop: 40, marginBottom: 20, color: '#1E293B' },
  resultCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 14,
    marginVertical: 8,
    elevation: 3,
  },
  resultTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 6, color: '#2563EB' },
});