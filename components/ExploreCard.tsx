import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import type { Destination } from '@/constants/mockData';

interface ExploreCardProps {
  destination: Destination;
  onPress: (id: string) => void;
}

export function ExploreCard({ destination, onPress }: ExploreCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(destination.id)}
      activeOpacity={0.85}
    >
      <Image source={{ uri: destination.image }} style={styles.image} />
      <View style={styles.overlay}>
        <View style={styles.categoryBadge}>
          <Text style={styles.category}>{destination.category}</Text>
        </View>
        <View>
          <Text style={styles.name}>{destination.name}</Text>
          <Text style={styles.country}>{destination.country}</Text>
          <Text style={styles.rating}>★ {destination.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 260,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#e0e0e0',
  },
  image: { width: '100%', height: '100%' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.28)',
    justifyContent: 'space-between',
    padding: 12,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  category: { fontSize: 12, fontWeight: '600', color: '#333' },
  name: { fontSize: 18, fontWeight: '700', color: '#fff' },
  country: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  rating: { fontSize: 14, color: '#FFD60A', fontWeight: '600' },
});
