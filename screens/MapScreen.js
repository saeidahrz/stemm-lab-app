import React, { useState } from 'react';
import { Text, TouchableOpacity, StyleSheet, ScrollView, View } from 'react-native';
import * as Location from 'expo-location';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [message, setMessage] = useState('');

  const getLocation = async () => {
    setMessage('Requesting GPS location...');

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setMessage('Location permission denied.');
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation.coords);
    setMessage('GPS location recorded successfully.');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>🗺️ Activity Map</Text>
      <Text style={styles.subtitle}>
        View and record GPS-tagged locations for STEMM activities.
      </Text>

      <View style={styles.mapBox}>
        <Text style={styles.mapIcon}>📍</Text>
        <Text style={styles.mapTitle}>Map View</Text>
        <Text style={styles.mapText}>
          Recorded challenge locations appear here.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current GPS Location</Text>
        <Text style={styles.cardText}>
          This feature supports location-aware learning by tagging where activities are completed.
        </Text>

        {location ? (
          <View style={styles.locationBox}>
            <Text style={styles.locationText}>Latitude: {location.latitude}</Text>
            <Text style={styles.locationText}>Longitude: {location.longitude}</Text>
          </View>
        ) : (
          <Text style={styles.placeholder}>No GPS location recorded yet.</Text>
        )}
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={getLocation}>
        <Text style={styles.buttonText}>Get Current Location</Text>
      </TouchableOpacity>

      {message !== '' && <Text style={styles.message}>{message}</Text>}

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
  mapBox: {
    height: 240,
    backgroundColor: '#14B8A6',
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginBottom: 18,
  },
  mapIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  mapTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
  },
  mapText: {
    color: '#ECFEFF',
    textAlign: 'center',
    marginTop: 8,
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
    lineHeight: 20,
    marginBottom: 12,
  },
  locationBox: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  locationText: {
    color: '#FFFFFF',
    marginBottom: 5,
  },
  placeholder: {
    color: '#94A3B8',
    marginTop: 8,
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