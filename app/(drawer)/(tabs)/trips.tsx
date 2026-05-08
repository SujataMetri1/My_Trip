import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { TripCard } from '@/components/TripCard';
import { MOCK_TRIPS } from '@/constants/mockData';

export default function TripsScreen() {
  const handleTripPress = (tripId: string) => {
    router.push({ pathname: '/trip-details', params: { tripId } });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>My Trips</Text>
        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Text style={styles.addIcon}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={MOCK_TRIPS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TripCard trip={item} onPress={handleTripPress} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: { fontSize: 26, fontWeight: '800', color: '#1a1a1a' },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addIcon: { fontSize: 22, color: '#fff', lineHeight: 26 },
  list: { paddingTop: 16, paddingBottom: 24 },
});
