import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Switch,
  View,
} from 'react-native';

export default function NotificationScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const viewNotifications = () => {
    if (!notificationsEnabled) {
      Alert.alert(
        'Notifications Disabled',
        'Please enable notifications to view SciQuest activity reminders.'
      );
      setNotificationMessage('Notifications are currently disabled.');
      return;
    }

    setNotificationMessage('Reminder: Complete your SciQuest STEMM activity today!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔔 Notifications</Text>
      <Text style={styles.subtitle}>
        Manage learning reminders and activity alerts.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Reminder Settings</Text>
        <Text style={styles.cardText}>
          Enable reminders to stay on track with your STEMM challenges.
        </Text>

        <View style={styles.row}>
          <Text style={styles.rowText}>Activity Reminders</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.primaryButton} onPress={viewNotifications}>
        <Text style={styles.buttonText}>View Notifications</Text>
      </TouchableOpacity>

      {notificationMessage !== '' && (
        <View style={styles.messageCard}>
          <Text style={styles.cardTitle}>Notification Message</Text>
          <Text style={styles.messageText}>{notificationMessage}</Text>
        </View>
      )}
    </View>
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
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 18,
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
  },
  row: {
    backgroundColor: '#111827',
    padding: 14,
    borderRadius: 16,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  primaryButton: {
    backgroundColor: '#14B8A6',
    padding: 16,
    borderRadius: 18,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  messageCard: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#334155',
    marginTop: 18,
  },
  messageText: {
    color: '#FACC15',
    fontWeight: 'bold',
  },
});