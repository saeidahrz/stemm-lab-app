import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function ReactionChallengeScreen() {
  const [status, setStatus] = useState('Press Start to begin.');
  const [reactionTime, setReactionTime] = useState(null);
  const [isWaiting, setIsWaiting] = useState(false);

  const startChallenge = () => {
    setReactionTime(null);
    setStatus('Wait for the signal...');
    setIsWaiting(true);

    setTimeout(() => {
      const fakeReaction = (Math.random() * 0.7 + 0.25).toFixed(2);
      setReactionTime(fakeReaction);
      setStatus('Signal appeared! Reaction recorded.');
      setIsWaiting(false);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>⚡ Reaction Board</Text>
      <Text style={styles.subtitle}>
        Test how quickly you respond to a visual signal.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How it works</Text>
        <Text style={styles.cardText}>1. Press Start Challenge.</Text>
        <Text style={styles.cardText}>2. Wait for the signal.</Text>
        <Text style={styles.cardText}>3. The app records your reaction result.</Text>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Reaction Time</Text>
        <Text style={styles.resultValue}>
          {reactionTime ? `${reactionTime}s` : '--'}
        </Text>
        <Text style={styles.statusText}>{status}</Text>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={startChallenge}>
        <Text style={styles.buttonText}>
          {isWaiting ? 'Waiting...' : 'Start Challenge'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => router.push('/results')}>
        <Text style={styles.buttonText}>View / Save Results</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 42,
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
    color: '#38BDF8',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    color: '#CBD5E1',
    marginBottom: 5,
  },
  resultCard: {
    backgroundColor: '#111827',
    padding: 26,
    borderRadius: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 18,
  },
  resultLabel: {
    color: '#CBD5E1',
    fontSize: 15,
  },
  resultValue: {
    color: '#14B8A6',
    fontSize: 52,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  statusText: {
    color: '#94A3B8',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
  },
  secondaryButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});