import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { MOCK_TRIPS } from '@/constants/mockData';
import { BookingForm, BookingDetails } from '@/components/BookingForm';

export default function BookingConfirmationScreen() {
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const trip = MOCK_TRIPS.find((t) => t.id === tripId);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleConfirm = (_details: BookingDetails) => {
    const ref = 'TA' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setBookingRef(ref);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>🎉</Text>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.refLabel}>Booking Reference</Text>
          <Text style={styles.refCode}>{bookingRef}</Text>
          <Text style={styles.successMsg}>
            Your trip to {trip?.destination ?? 'your destination'} has been booked successfully.
            Check your email for confirmation details.
          </Text>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.replace('/(drawer)/(tabs)/trips')}
          >
            <Text style={styles.homeButtonText}>Back to My Trips</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <BookingForm
          tripId={tripId ?? ''}
          tripName={trip?.destination ?? 'Unknown Trip'}
          onConfirm={handleConfirm}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  successIcon: { fontSize: 72, marginBottom: 16 },
  successTitle: { fontSize: 28, fontWeight: '800', color: '#1a1a1a', marginBottom: 20 },
  refLabel: { fontSize: 14, color: '#888', marginBottom: 6 },
  refCode: {
    fontSize: 28,
    fontWeight: '800',
    color: '#007AFF',
    letterSpacing: 4,
    marginBottom: 20,
  },
  successMsg: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  homeButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
  },
  homeButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
