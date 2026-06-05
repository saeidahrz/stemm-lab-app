import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, TextInput, ScrollView, View } from 'react-native';

export default function SQLiteScreen() {
  const [activity, setActivity] = useState('Reaction Challenge');
  const [score, setScore] = useState('85');
  const [offlineResults, setOfflineResults] = useState([]);
  const [message, setMessage] = useState('');

  const saveOffline = () => {
    const newResult = {
      id: Date.now(),
      activity,
      score,
    };

    setOfflineResults([...offlineResults, newResult]);
    setMessage('Result saved locally for offline access.');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>💾 Offline Storage</Text>
      <Text style={styles.subtitle}>
        Store activity results locally when internet access is unavailable.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Save Offline Result</Text>
        <Text style={styles.cardText}>
          This supports offline access by keeping activity results available locally.
        </Text>

        <TextInput
          style={styles.input}
          value={activity}
          onChangeText={setActivity}
          placeholder="Activity name"
          placeholderTextColor="#94A3B8"
        />

        <TextInput
          style={styles.input}
          value={score}
          onChangeText={setScore}
          placeholder="Score"
          placeholderTextColor="#94A3B8"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.primaryButton} onPress={saveOffline}>
          <Text style={styles.buttonText}>Save Offline</Text>
        </TouchableOpacity>

        {message !== '' && <Text style={styles.message}>{message}</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Offline Results</Text>

        {offlineResults.length === 0 ? (
          <Text style={styles.cardText}>No offline results saved yet.</Text>
        ) : (
          offlineResults.map((item) => (
            <View key={item.id} style={styles.resultItem}>
              <Text style={styles.resultTitle}>{item.activity}</Text>
              <Text style={styles.resultText}>Score: {item.score}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Prototype Note</Text>
        <Text style={styles.noteText}>
          This screen demonstrates the offline storage workflow. In the final mobile build, SQLite is used for persistent local result storage.
        </Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0F172A',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 42,
    color: '#FFFFFF',
  },
  subtitle: {
    color: '#CBD5E1',
    marginTop: 8,
    marginBottom: 24,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#38BDF8',
    marginBottom: 10,
  },
  cardText: {
    color: '#CBD5E1',
    lineHeight: 20,
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#0F172A',
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#334155',
    padding: 14,
    borderRadius: 16,
    marginVertical: 8,
  },
  primaryButton: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 18,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  message: {
    color: '#FACC15',
    fontWeight: 'bold',
    marginTop: 12,
    textAlign: 'center',
  },
  resultItem: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  resultTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  resultText: {
    color: '#CBD5E1',
    marginTop: 4,
  },
  noteCard: {
    backgroundColor: '#111827',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  noteTitle: {
    color: '#14B8A6',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  noteText: {
    color: '#CBD5E1',
    lineHeight: 20,
    fontSize: 13,
  },
});