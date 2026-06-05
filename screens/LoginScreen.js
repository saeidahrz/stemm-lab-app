import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    setMessage('Signing in...');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace('/dashboard');
    } catch (error) {
      setMessage('Login failed. Please check your email and password.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.logo}>⚛️</Text>
      </View>

      <Text style={styles.title}>SciQuest</Text>
      <Text style={styles.subtitle}>Explore. Experiment. Compete.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome Back</Text>
        <Text style={styles.cardSubtitle}>Sign in to continue your STEMM challenges</Text>

        <TextInput
          style={styles.input}
          placeholder="Email address"
          placeholderTextColor="#94A3B8"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        {message !== '' && <Text style={styles.message}>{message}</Text>}

        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text style={styles.link}>Create a new account</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        Hands-on science challenges for curious learners.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#0F172A',
    padding: 24,
    justifyContent: 'center',
  },

  logoBox: {
    width: 92,
    height: 92,
    borderRadius: 28,
    backgroundColor: '#1E40AF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#38BDF8',
  },

  logo: {
    fontSize: 44,
  },

  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#67E8F9',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#1E293B',
    padding: 24,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#334155',
  },

  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },

  cardSubtitle: {
    color: '#CBD5E1',
    marginBottom: 20,
  },

  input: {
    backgroundColor: '#0F172A',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },

  button: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },

  link: {
    color: '#38BDF8',
    textAlign: 'center',
    marginTop: 20,
    fontWeight: 'bold',
  },

  message: {
    color: '#FACC15',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: 'bold',
  },

  footer: {
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 24,
    fontSize: 13,
  },
});