import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { Trip } from '@/constants/mockData';

interface TripDetailHeaderProps {
  trip: Trip;
}

export function TripDetailHeader({ trip }: TripDetailHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.destination}>{trip.destination}</Text>
      <Text style={styles.country}>{trip.country}</Text>
      <View style={styles.row}>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Departure</Text>
          <Text style={styles.infoValue}>{trip.date}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Return</Text>
          <Text style={styles.infoValue}>{trip.returnDate}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Price</Text>
          <Text style={styles.infoValue}>${trip.price.toLocaleString()}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  destination: { fontSize: 28, fontWeight: '800', color: '#1a1a1a' },
  country: { fontSize: 16, color: '#666', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  infoBox: { flex: 1, alignItems: 'center' },
  infoLabel: { fontSize: 12, color: '#888', marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
  divider: { width: 1, height: 32, backgroundColor: '#e0e0e0' },
});
