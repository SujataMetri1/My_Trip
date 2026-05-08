import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import type { Trip } from '@/constants/mockData';

interface TripCardProps {
  trip: Trip;
  onPress: (id: string) => void;
}

const STATUS_COLORS: Record<Trip['status'], string> = {
  upcoming: '#34C759',
  completed: '#8E8E93',
  cancelled: '#FF3B30',
};

export function TripCard({ trip, onPress }: TripCardProps) {
  const statusColor = STATUS_COLORS[trip.status];
  const statusLabel = trip.status.charAt(0).toUpperCase() + trip.status.slice(1);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(trip.id)} activeOpacity={0.85}>
      <Image source={{ uri: trip.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.destination}>{trip.destination}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '22' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>{statusLabel}</Text>
          </View>
        </View>
        <Text style={styles.country}>{trip.country}</Text>
        <Text style={styles.date}>
          {trip.date} → {trip.returnDate}
        </Text>
        <Text style={styles.price}>${trip.price.toLocaleString()}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  image: { width: '100%', height: 160, backgroundColor: '#e0e0e0' },
  content: { padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  destination: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: '600' },
  country: { fontSize: 14, color: '#666', marginBottom: 6 },
  date: { fontSize: 13, color: '#888', marginBottom: 6 },
  price: { fontSize: 18, fontWeight: '700', color: '#007AFF' },
});
