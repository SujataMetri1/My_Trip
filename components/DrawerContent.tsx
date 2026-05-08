import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { router } from 'expo-router';

const MENU_ITEMS = [
  { label: 'Home', icon: '🏠', route: '/(drawer)/(tabs)/trips' },
  { label: 'Settings', icon: '⚙️', route: '/(drawer)/settings' },
  { label: 'Saved Places', icon: '📍', route: '/(drawer)/saved-places' },
  { label: 'Help', icon: '❓', route: '/(drawer)/help' },
] as const;

export function DrawerContent(props: DrawerContentComponentProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appIcon}>✈️</Text>
        <Text style={styles.appName}>TravelApp</Text>
        <Text style={styles.tagline}>Your Smart Travel Companion</Text>
      </View>
      <View style={styles.divider} />
      {MENU_ITEMS.map((item) => (
        <TouchableOpacity
          key={item.route}
          style={styles.menuItem}
          activeOpacity={0.7}
          onPress={() => {
            props.navigation.closeDrawer();
            router.push(item.route as any);
          }}
        >
          <Text style={styles.menuIcon}>{item.icon}</Text>
          <Text style={styles.menuLabel}>{item.label}</Text>
        </TouchableOpacity>
      ))}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => {
            props.navigation.closeDrawer();
            router.replace('/');
          }}
        >
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 24, paddingTop: 40 },
  appIcon: { fontSize: 40, marginBottom: 8 },
  appName: { fontSize: 26, fontWeight: '800', color: '#007AFF' },
  tagline: { fontSize: 13, color: '#888', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginHorizontal: 16, marginBottom: 8 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  menuIcon: { fontSize: 22, marginRight: 16 },
  menuLabel: { fontSize: 16, fontWeight: '500', color: '#1a1a1a' },
  footer: { flex: 1, justifyContent: 'flex-end', padding: 24 },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#FF3B30',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  logoutText: { color: '#FF3B30', fontWeight: '600', fontSize: 15 },
});
