import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import {
  MOCK_FLIGHTS,
  MOCK_HOTELS,
  MOCK_TRAINS,
  FlightResult,
  HotelResult,
  TrainResult,
} from '@/constants/mockData';
import { SearchResultCard } from '@/components/SearchResultCard';
import type { SearchType } from '@/components/SearchBar';

const TYPE_ICONS: Record<SearchType, string> = {
  flights: '✈️',
  hotels:  '🏨',
  trains:  '🚆',
};

export default function SearchResultsScreen() {
  const { type, from, to, date } = useLocalSearchParams<{
    type: SearchType;
    from: string;
    to: string;
    date: string;
  }>();

  const searchType: SearchType = type ?? 'flights';

  const data: (FlightResult | HotelResult | TrainResult)[] =
    searchType === 'flights' ? MOCK_FLIGHTS :
    searchType === 'hotels'  ? MOCK_HOTELS  :
    MOCK_TRAINS;

  const handleBook = (_id: string) => {
    // Navigate to booking confirmation — in a real app pass the result's id
    router.push({ pathname: '/booking-confirmation', params: { tripId: 'Paris2026' } });
  };

  const renderItem = ({ item }: { item: FlightResult | HotelResult | TrainResult }) => {
    if (searchType === 'flights') {
      return <SearchResultCard type="flights" data={item as FlightResult} onBook={handleBook} />;
    }
    if (searchType === 'hotels') {
      return <SearchResultCard type="hotels" data={item as HotelResult} onBook={handleBook} />;
    }
    return <SearchResultCard type="trains" data={item as TrainResult} onBook={handleBook} />;
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.typeIcon}>{TYPE_ICONS[searchType]}</Text>
          <View>
            <Text style={styles.query}>
              {searchType === 'hotels' ? from : `${from} → ${to}`}
            </Text>
            <Text style={styles.meta}>
              {date}  ·  {data.length} results
            </Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No results found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  typeIcon: { fontSize: 28 },
  query: { fontSize: 18, fontWeight: '800', color: '#1a1a1a' },
  meta: { fontSize: 12, color: '#888', marginTop: 1 },
  backBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  backText: { fontSize: 13, fontWeight: '600', color: '#007AFF' },
  list: { paddingVertical: 16 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#aaa' },
});
