import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import {
  MOCK_ITINERARIES,
  MOCK_TRIPS,
  DayPlan,
  Activity,
} from '@/constants/mockData';
import { ItineraryTimeline } from '@/components/ItineraryTimeline';
import { AddActivityForm, NewActivity } from '@/components/AddActivityForm';

export default function ItineraryDetailScreen() {
  const { tripId } = useLocalSearchParams<{ tripId: string }>();
  const trip = MOCK_TRIPS.find((t) => t.id === tripId);
  const base = MOCK_ITINERARIES.find((it) => it.tripId === tripId);

  const [days, setDays] = useState<DayPlan[]>(base?.days ?? []);
  const [showModal, setShowModal] = useState(false);

  const totalActivities = days.reduce((sum, d) => sum + d.activities.length, 0);

  const handleAddActivity = (newActivity: NewActivity) => {
    const id = 'act_' + Date.now().toString();
    const activity: Activity = { id, ...newActivity };

    // Add to last day, or create Day 1 if empty
    setDays((prev) => {
      if (prev.length === 0) {
        return [{ day: 1, date: trip?.date ?? 'Day 1', activities: [activity] }];
      }
      const lastDay = prev[prev.length - 1];
      return prev.map((d) =>
        d.day === lastDay.day
          ? {
              ...d,
              activities: [...d.activities, activity].sort((a, b) =>
                a.time.localeCompare(b.time)
              ),
            }
          : d
      );
    });
    setShowModal(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.tripName}>{trip?.destination ?? 'Trip'} Itinerary</Text>
        <Text style={styles.dates}>
          {trip?.date} → {trip?.returnDate}
        </Text>
        {/* Summary bar */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{days.length}</Text>
            <Text style={styles.summaryLabel}>Days</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalActivities}</Text>
            <Text style={styles.summaryLabel}>Activities</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>${trip?.price.toLocaleString()}</Text>
            <Text style={styles.summaryLabel}>Budget</Text>
          </View>
        </View>
      </View>

      {/* Timeline */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {days.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📅</Text>
            <Text style={styles.emptyTitle}>No itinerary yet</Text>
            <Text style={styles.emptySubtitle}>
              Tap the + button to add your first activity
            </Text>
          </View>
        ) : (
          days.map((day) => <ItineraryTimeline key={day.day} day={day} />)
        )}
        <View style={styles.bottomPad} />
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowModal(true)}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      {/* Add Activity Modal */}
      <Modal visible={showModal} animationType="slide" presentationStyle="pageSheet">
        <AddActivityForm
          onAdd={handleAddActivity}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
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
  tripName: { fontSize: 22, fontWeight: '800', color: '#1a1a1a' },
  dates: { fontSize: 13, color: '#888', marginTop: 2, marginBottom: 12 },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: '#f4f4f4',
    borderRadius: 12,
    padding: 10,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { fontSize: 16, fontWeight: '800', color: '#007AFF' },
  summaryLabel: { fontSize: 11, color: '#888', marginTop: 1 },
  summaryDivider: { width: 1, backgroundColor: '#ddd', marginHorizontal: 6 },
  scroll: { paddingTop: 16 },
  empty: { alignItems: 'center', marginTop: 60, paddingHorizontal: 40 },
  emptyIcon: { fontSize: 56, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#555' },
  emptySubtitle: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  bottomPad: { height: 100 },
  fab: {
    position: 'absolute',
    bottom: 28,
    right: 22,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: { fontSize: 30, color: '#fff', lineHeight: 34 },
});
