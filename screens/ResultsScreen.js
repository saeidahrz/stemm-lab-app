import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity, TextInput, View } from 'react-native';
import { addDoc, collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../services/firebaseConfig';

export default function ResultsScreen() {
  const [score, setScore] = useState('85');
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');
  const [resultsHistory, setResultsHistory] = useState([]);

  const badWords = ['damn', 'hell', 'stupid'];

  const containsProfanity = (text) => {
    return badWords.some((word) => text.toLowerCase().includes(word));
  };

  const loadResults = async () => {
    try {
      const q = query(collection(db, 'results'), orderBy('date', 'desc'), limit(5));
      const querySnapshot = await getDocs(q);
      const results = [];

      querySnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() });
      });

      setResultsHistory(results);
      setMessage('Recent results loaded from Firestore.');
    } catch (error) {
      setMessage(error.message);
    }
  };

  const saveResult = async () => {
    if (containsProfanity(comment)) {
      setMessage('Please remove inappropriate language before saving.');
      return;
    }

    try {
      await addDoc(collection(db, 'results'), {
        teamName: 'STEMM Explorers',
        activity: 'Reaction Challenge',
        score: Number(score),
        comment: comment,
        date: new Date().toISOString(),
      });

      setMessage('Result saved successfully.');
      setScore('85');
      setComment('');
      loadResults();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>📊 Results</Text>
      <Text style={styles.subtitle}>
        Track your challenge performance and save reflections safely.
      </Text>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>3</Text>
          <Text style={styles.summaryLabel}>Activities</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>85</Text>
          <Text style={styles.summaryLabel}>Avg Score</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>#4</Text>
          <Text style={styles.summaryLabel}>Rank</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Challenge Summary</Text>

        <View style={styles.resultItem}>
          <Text style={styles.resultName}>⚡ Reaction Board</Text>
          <Text style={styles.resultDetail}>Best time: 0.42 seconds • Attempts: 3</Text>
        </View>

        <View style={styles.resultItem}>
          <Text style={styles.resultName}>🏗️ Earthquake Lab</Text>
          <Text style={styles.resultDetail}>Stability score: 82% • Attempts: 2</Text>
        </View>

        <View style={styles.resultItem}>
          <Text style={styles.resultName}>🔊 Sound Hunter</Text>
          <Text style={styles.resultDetail}>Highest sound: 78 dB • GPS records: 3</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Save New Result</Text>
        <Text style={styles.cardText}>
          Add a score and reflection. Inappropriate language is blocked before saving.
        </Text>

        <TextInput
          style={styles.input}
          value={score}
          onChangeText={setScore}
          keyboardType="numeric"
          placeholder="Enter score"
          placeholderTextColor="#94A3B8"
        />

        <TextInput
          style={styles.input}
          value={comment}
          onChangeText={setComment}
          placeholder="Enter activity reflection/comment"
          placeholderTextColor="#94A3B8"
        />

        <TouchableOpacity style={styles.primaryButton} onPress={saveResult}>
          <Text style={styles.buttonText}>Save Result</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={loadResults}>
          <Text style={styles.buttonText}>Load Recent Results</Text>
        </TouchableOpacity>

        {message !== '' && <Text style={styles.message}>{message}</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recent Results History</Text>

        {resultsHistory.length === 0 ? (
          <Text style={styles.cardText}>No recent results loaded yet.</Text>
        ) : (
          resultsHistory.map((item) => (
            <View key={item.id} style={styles.historyItem}>
              <Text style={styles.historyTitle}>{item.activity}</Text>
              <Text style={styles.historyText}>Team: {item.teamName}</Text>
              <Text style={styles.historyText}>Score: {item.score}</Text>
              <Text style={styles.historyText}>
                Comment: {item.comment || 'No comment'}
              </Text>
            </View>
          ))
        )}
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
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#14B8A6',
    padding: 14,
    borderRadius: 20,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  summaryLabel: {
    color: '#ECFEFF',
    marginTop: 4,
    fontSize: 12,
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
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#38BDF8',
  },
  cardText: {
    color: '#CBD5E1',
    marginBottom: 12,
    lineHeight: 20,
  },
  resultItem: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    marginTop: 10,
  },
  resultName: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  resultDetail: {
    color: '#94A3B8',
    marginTop: 4,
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
    padding: 15,
    borderRadius: 16,
    marginTop: 8,
  },
  secondaryButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 16,
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  message: {
    marginTop: 12,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#FACC15',
  },
  historyItem: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  historyTitle: {
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  historyText: {
    color: '#CBD5E1',
    marginTop: 4,
  },
});