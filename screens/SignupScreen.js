import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSignup = async () => {
    setMessage('Creating account...');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      setMessage('Account created successfully!');
      router.replace('/login');
    } catch (error) {
      setMessage('Signup failed. Please check your details.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>⚛️</Text>
      <Text style={styles.title}>Create Your Account</Text>
      <Text style={styles.subtitle}>Join SciQuest and start your STEMM challenge journey.</Text>

      <TextInput
        style={styles.input}
        placeholder="Full name"
        placeholderTextColor="#94A3B8"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Team name"
        placeholderTextColor="#94A3B8"
        value={teamName}
        onChangeText={setTeamName}
      />

      <TextInput
        style={styles.input}
        placeholder="Grade / Year level"
        placeholderTextColor="#94A3B8"
        value={gradeLevel}
        onChangeText={setGradeLevel}
      />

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

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      {message !== '' && <Text style={styles.message}>{message}</Text>}

      <TouchableOpacity onPress={() => router.push('/login')}>
        <Text style={styles.link}>Already have an account? Sign in</Text>
      </TouchableOpacity>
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
  logo: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 26,
  },
  input: {
    backgroundColor: '#1E293B',
    color: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 13,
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
  message: {
    color: '#FACC15',
    textAlign: 'center',
    marginTop: 14,
    fontWeight: 'bold',
  },
  link: {
    color: '#38BDF8',
    textAlign: 'center',
    marginTop: 22,
    fontWeight: 'bold',
  },
});