import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView, View } from 'react-native';

export default function TaskManagerScreen() {
  const [backgroundStatus, setBackgroundStatus] = useState('Ready');
  const [syncStatus, setSyncStatus] = useState('Waiting');
  const [scoreStatus, setScoreStatus] = useState('Waiting');

  const runBackgroundTask = () => {
    setBackgroundStatus('Running...');

    setTimeout(() => {
      setBackgroundStatus('Activity reminder prepared successfully.');
    }, 1500);
  };

  const runParallelTasks = () => {
    setSyncStatus('Syncing...');
    setScoreStatus('Processing...');

    Promise.all([
      new Promise((resolve) =>
        setTimeout(() => resolve('Firestore sync completed.'), 1200)
      ),
      new Promise((resolve) =>
        setTimeout(() => resolve('Score processing completed.'), 1600)
      ),
    ]).then((results) => {
      setSyncStatus(results[0]);
      setScoreStatus(results[1]);
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>⚙️ Background Tasks</Text>
      <Text style={styles.subtitle}>
        Demonstrates Work Manager and Parallel Programming features used within SciQuest.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Work Manager</Text>

        <Text style={styles.cardText}>
          Simulates background processing used for reminders and scheduled tasks.
        </Text>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Current Status</Text>
          <Text style={styles.statusText}>{backgroundStatus}</Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={runBackgroundTask}>
          <Text style={styles.buttonText}>Run Background Task</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Parallel Programming</Text>

        <Text style={styles.cardText}>
          Demonstrates two asynchronous operations running simultaneously.
        </Text>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Firestore Sync</Text>
          <Text style={styles.statusText}>{syncStatus}</Text>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Score Processing</Text>
          <Text style={styles.statusText}>{scoreStatus}</Text>
        </View>

        <TouchableOpacity style={styles.secondaryButton} onPress={runParallelTasks}>
          <Text style={styles.buttonText}>Run Parallel Tasks</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Technical Features Demonstrated</Text>

        <Text style={styles.infoText}>✓ Work Manager / Background Tasks</Text>
        <Text style={styles.infoText}>✓ Parallel Programming</Text>
        <Text style={styles.infoText}>✓ Firestore Synchronisation</Text>
        <Text style={styles.infoText}>✓ Activity Reminder Processing</Text>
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
    marginBottom: 14,
  },
  statusBox: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statusLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  statusText: {
    color: '#14B8A6',
    fontWeight: 'bold',
    marginTop: 4,
  },
  primaryButton: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 18,
    marginTop: 8,
  },
  secondaryButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#111827',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  infoTitle: {
    color: '#14B8A6',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: '#CBD5E1',
    marginBottom: 5,
  },
});