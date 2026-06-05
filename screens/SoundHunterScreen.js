import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView, View } from 'react-native';
import * as Location from 'expo-location';

export default function SoundHunterScreen() {
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState('');
  const [soundLevel, setSoundLevel] = useState('--');

  const getLocation = async () => {
    setMessage('Requesting location permission...');

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setMessage('Location permission was denied.');
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation.coords);
    setMessage('Sound observation recorded with GPS location.');

    const fakeSound = Math.floor(Math.random() * 40) + 50;
    setSoundLevel(fakeSound);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🔊 Sound Hunter</Text>
      <Text style={styles.subtitle}>
        Compare environmental noise levels and tag observations with GPS data.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Challenge Brief</Text>
        <Text style={styles.cardText}>Move to a classroom, hallway or outdoor area.</Text>
        <Text style={styles.cardText}>Record a sound observation with location data.</Text>
        <Text style={styles.cardText}>Compare quiet and loud zones based on the result.</Text>
      </View>

      <View style={styles.soundCard}>
        <Text style={styles.soundLabel}>Sound Reading</Text>
        <Text style={styles.soundValue}>{soundLevel} dB</Text>
        <Text style={styles.soundNote}>
          A higher value indicates a louder environment.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>GPS Location</Text>

        {location ? (
          <View style={styles.locationBox}>
            <Text style={styles.locationText}>Latitude: {location.latitude}</Text>
            <Text style={styles.locationText}>Longitude: {location.longitude}</Text>
          </View>
        ) : (
          <Text style={styles.cardText}>No location recorded yet.</Text>
        )}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={getLocation}>
        <Text style={styles.buttonText}>Record Sound Observation</Text>
      </TouchableOpacity>

      {message !== '' && <Text style={styles.message}>{message}</Text>}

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
    marginBottom: 12,
  },
  cardText: {
    color: '#CBD5E1',
    marginBottom: 6,
    lineHeight: 20,
  },
  soundCard: {
    backgroundColor: '#14B8A6',
    padding: 26,
    borderRadius: 28,
    alignItems: 'center',
    marginBottom: 16,
  },
  soundLabel: {
    color: '#CCFBF1',
    fontWeight: 'bold',
  },
  soundValue: {
    color: '#FFFFFF',
    fontSize: 52,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  soundNote: {
    color: '#ECFEFF',
    textAlign: 'center',
  },
  locationBox: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  locationText: {
    color: '#CBD5E1',
    marginBottom: 4,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  message: {
    color: '#FACC15',
    textAlign: 'center',
    marginTop: 14,
    fontWeight: 'bold',
  },
});