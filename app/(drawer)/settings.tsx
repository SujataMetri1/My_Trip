import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, ScrollView, SafeAreaView } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [locationServices, setLocationServices] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [offlineMaps, setOfflineMaps] = useState(false);

  const settings = [
    {
      label: 'Push Notifications',
      description: 'Receive trip alerts and updates',
      value: notifications,
      onToggle: setNotifications,
    },
    {
      label: 'Location Services',
      description: 'Allow app to access your location',
      value: locationServices,
      onToggle: setLocationServices,
    },
    {
      label: 'Dark Mode',
      description: 'Use dark theme throughout the app',
      value: darkMode,
      onToggle: setDarkMode,
    },
    {
      label: 'Offline Maps',
      description: 'Download maps for offline use',
      value: offlineMaps,
      onToggle: setOfflineMaps,
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        {settings.map((setting, i) => (
          <View key={i} style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>{setting.label}</Text>
              <Text style={styles.settingDesc}>{setting.description}</Text>
            </View>
            <Switch
              value={setting.value}
              onValueChange={setting.onToggle}
              trackColor={{ false: '#e0e0e0', true: '#007AFF' }}
              thumbColor="#fff"
            />
          </View>
        ))}
        <View style={styles.version}>
          <Text style={styles.versionText}>TravelApp v1.0.0</Text>
          <Text style={styles.versionText}>Deep link: travelapp://trip/Paris2026</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingInfo: { flex: 1, marginRight: 12 },
  settingLabel: { fontSize: 16, fontWeight: '500', color: '#1a1a1a' },
  settingDesc: { fontSize: 13, color: '#888', marginTop: 2 },
  version: { padding: 24, alignItems: 'center', gap: 6 },
  versionText: { fontSize: 13, color: '#aaa' },
});
