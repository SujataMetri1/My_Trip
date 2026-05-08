import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { MOCK_TRIPS } from '@/constants/mockData';
import { DestinationCarousel } from '@/components/DestinationCarousel';
import { TripDetailHeader } from '@/components/TripDetailHeader';

const HIGHLIGHTS = [
  'Round-trip flights included',
  'Hotel accommodation',
  'City tour guide',
  'Travel insurance',
];

export default function TripDetailsScreen() {
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const trip = MOCK_TRIPS.find((t) => t.id === tripId);

  if (!trip) {
    return (
      <SafeAreaView style={styles.notFound}>
        <Text style={styles.notFoundIcon}>🔍</Text>
        <Text style={styles.notFoundText}>Trip not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <DestinationCarousel photos={trip.photos} />
        <TripDetailHeader trip={trip} />
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About this Trip</Text>
          <Text style={styles.description}>{trip.description}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Highlights</Text>
          {HIGHLIGHTS.map((h, i) => (
            <View key={i} style={styles.highlight}>
              <Text style={styles.checkmark}>✓</Text>
              <Text style={styles.highlightText}>{h}</Text>
            </View>
          ))}
        </View>
        <View style={styles.bottomPadding} />
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.price}>${trip.price.toLocaleString()}</Text>
        </View>
        <TouchableOpacity
          style={styles.bookButton}
          onPress={() => router.push({ pathname: '/booking-confirmation', params: { tripId: trip.id } })}
        >
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  notFoundIcon: { fontSize: 48, marginBottom: 12 },
  notFoundText: { fontSize: 18, color: '#888' },
  backButton: { marginTop: 16, padding: 12, backgroundColor: '#007AFF', borderRadius: 10 },
  backButtonText: { color: '#fff', fontWeight: '600' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a1a', marginBottom: 10 },
  description: { fontSize: 15, color: '#555', lineHeight: 22 },
  highlight: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  checkmark: { color: '#34C759', fontSize: 16, marginRight: 10, fontWeight: '700' },
  highlightText: { fontSize: 15, color: '#333' },
  bottomPadding: { height: 100 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 10,
  },
  priceLabel: { fontSize: 12, color: '#888' },
  price: { fontSize: 22, fontWeight: '800', color: '#007AFF' },
  bookButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  bookButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
