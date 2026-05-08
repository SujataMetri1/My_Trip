import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { SearchBar, SearchType } from '@/components/SearchBar';

const POPULAR_ROUTES = [
  { icon: '✈️', label: 'Flight',  from: 'New York', to: 'Paris',     price: 489 },
  { icon: '🏨', label: 'Hotel',   from: 'Paris',    to: '5 nights',  price: 120 },
  { icon: '🚆', label: 'Train',   from: 'Paris',    to: 'Amsterdam', price: 45  },
  { icon: '✈️', label: 'Flight',  from: 'London',   to: 'Tokyo',     price: 720 },
];

export default function SearchScreen() {
  const [searchType, setSearchType] = useState<SearchType>('flights');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  const handleSearch = () => {
    router.push({
      pathname: '/search-results',
      params: { type: searchType, from: from || 'Any', to: to || 'Any', date: date || 'Any date' },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Search</Text>
          <Text style={styles.subtitle}>Flights, hotels & trains</Text>
        </View>

        <SearchBar
          type={searchType}
          onTypeChange={setSearchType}
          from={from}
          to={to}
          date={date}
          onFromChange={setFrom}
          onToChange={setTo}
          onDateChange={setDate}
          onSearch={handleSearch}
        />

        {/* Popular routes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Routes</Text>
          {POPULAR_ROUTES.map((route, i) => (
            <View
              key={i}
              style={[styles.routeRow, i === POPULAR_ROUTES.length - 1 && styles.lastRow]}
            >
              <Text style={styles.routeIcon}>{route.icon}</Text>
              <View style={styles.routeInfo}>
                <Text style={styles.routeLabel}>{route.label}</Text>
                <Text style={styles.routeFromTo}>
                  {route.from} → {route.to}
                </Text>
              </View>
              <Text style={styles.routePrice}>from ${route.price}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { padding: 16, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#1a1a1a' },
  subtitle: { fontSize: 14, color: '#888', marginTop: 4 },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  lastRow: { borderBottomWidth: 0 },
  routeIcon: { fontSize: 24, marginRight: 12 },
  routeInfo: { flex: 1 },
  routeLabel: { fontSize: 13, fontWeight: '600', color: '#1a1a1a' },
  routeFromTo: { fontSize: 12, color: '#888', marginTop: 1 },
  routePrice: { fontSize: 14, fontWeight: '700', color: '#007AFF' },
});
