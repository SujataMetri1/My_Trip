import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MOCK_TRIPS, MOCK_ITINERARIES } from '@/constants/mockData';

export default function ItineraryScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Itinerary</Text>
        <Text style={styles.subtitle}>Your day-by-day plans</Text>
      </View>

      <FlatList
        data={MOCK_TRIPS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const itinerary = MOCK_ITINERARIES.find((it) => it.tripId === item.id);
          const dayCount = itinerary?.days.length ?? 0;
          const activityCount = itinerary?.days.reduce(
            (sum, d) => sum + d.activities.length,
            0
          ) ?? 0;

          return (
            <View style={styles.card}>
              {/* Trip info */}
              <View style={styles.cardTop}>
                <View style={styles.cardInfo}>
                  <Text style={styles.destination}>{item.destination}</Text>
                  <Text style={styles.country}>{item.country}</Text>
                  <Text style={styles.dates}>
                    {item.date} → {item.returnDate}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: item.status === 'upcoming' ? '#34C759' : '#8E8E93' },
                  ]}
                />
              </View>

              {/* Stats */}
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{dayCount}</Text>
                  <Text style={styles.statLabel}>Days planned</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{activityCount}</Text>
                  <Text style={styles.statLabel}>Activities</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statValue}>${item.price.toLocaleString()}</Text>
                  <Text style={styles.statLabel}>Budget</Text>
                </View>
              </View>

              {/* Action */}
              <TouchableOpacity
                style={styles.viewBtn}
                activeOpacity={0.85}
                onPress={() =>
                  router.push({
                    pathname: '/itinerary/[tripId]',
                    params: { tripId: item.id },
                  })
                }
              >
                <Text style={styles.viewBtnText}>
                  {dayCount > 0 ? 'View Timeline' : 'Build Itinerary'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a' },
  subtitle: { fontSize: 14, color: '#888', marginTop: 2 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  cardInfo: { flex: 1 },
  destination: { fontSize: 20, fontWeight: '800', color: '#1a1a1a' },
  country: { fontSize: 13, color: '#888', marginTop: 1 },
  dates: { fontSize: 12, color: '#aaa', marginTop: 4 },
  statusDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 16, fontWeight: '800', color: '#007AFF' },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: '#e0e0e0', marginHorizontal: 8 },
  viewBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewBtnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
});
