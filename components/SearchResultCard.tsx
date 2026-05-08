import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { FlightResult, HotelResult, TrainResult } from '@/constants/mockData';
import type { SearchType } from './SearchBar';

type SearchResultCardProps =
  | { type: 'flights'; data: FlightResult; onBook: (id: string) => void }
  | { type: 'hotels';  data: HotelResult;  onBook: (id: string) => void }
  | { type: 'trains';  data: TrainResult;  onBook: (id: string) => void };

export function SearchResultCard(props: SearchResultCardProps) {
  if (props.type === 'flights') {
    const { data, onBook } = props;
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.operator}>{data.airline}</Text>
          <Text style={styles.price}>${data.price}</Text>
        </View>
        <View style={styles.routeRow}>
          <View style={styles.timeBox}>
            <Text style={styles.time}>{data.departure}</Text>
            <Text style={styles.location}>{data.from}</Text>
          </View>
          <View style={styles.midCol}>
            <Text style={styles.duration}>{data.duration}</Text>
            <View style={styles.routeLine}>
              <View style={styles.dot} />
              <View style={styles.dashedLine} />
              <View style={styles.dot} />
            </View>
            <Text style={styles.stops}>
              {data.stops === 0 ? '✓ Non-stop' : `${data.stops} stop`}
            </Text>
          </View>
          <View style={[styles.timeBox, styles.rightAlign]}>
            <Text style={styles.time}>{data.arrival}</Text>
            <Text style={styles.location}>{data.to}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.bookBtn} onPress={() => onBook(data.id)}>
          <Text style={styles.bookBtnText}>Book Flight</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (props.type === 'hotels') {
    const { data, onBook } = props;
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.operator}>{data.name}</Text>
            <Text style={styles.subLocation}>📍 {data.location}</Text>
          </View>
          <View style={styles.priceCol}>
            <Text style={styles.price}>${data.pricePerNight}</Text>
            <Text style={styles.perNight}>/night</Text>
          </View>
        </View>
        <View style={styles.starsRow}>
          <Text style={styles.stars}>{'★'.repeat(data.stars)}{'☆'.repeat(5 - data.stars)}</Text>
          <Text style={styles.rating}>{data.rating} / 5</Text>
        </View>
        <View style={styles.amenitiesRow}>
          {data.amenities.map((a, i) => (
            <View key={i} style={styles.chip}>
              <Text style={styles.chipText}>{a}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.bookBtn} onPress={() => onBook(data.id)}>
          <Text style={styles.bookBtnText}>Book Hotel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // trains
  const { data, onBook } = props;
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.operator}>{data.operator}</Text>
        <Text style={styles.price}>${data.price}</Text>
      </View>
      <View style={styles.routeRow}>
        <View style={styles.timeBox}>
          <Text style={styles.time}>{data.departure}</Text>
          <Text style={styles.location}>{data.from}</Text>
        </View>
        <View style={styles.midCol}>
          <Text style={styles.duration}>{data.duration}</Text>
          <View style={styles.routeLine}>
            <View style={styles.dot} />
            <View style={styles.dashedLine} />
            <View style={styles.dot} />
          </View>
          <Text style={styles.stops}>🚆 Direct</Text>
        </View>
        <View style={[styles.timeBox, styles.rightAlign]}>
          <Text style={styles.time}>{data.arrival}</Text>
          <Text style={styles.location}>{data.to}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bookBtn} onPress={() => onBook(data.id)}>
        <Text style={styles.bookBtnText}>Book Train</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  operator: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  subLocation: { fontSize: 12, color: '#888', marginTop: 2 },
  price: { fontSize: 22, fontWeight: '800', color: '#007AFF' },
  priceCol: { alignItems: 'flex-end' },
  perNight: { fontSize: 11, color: '#888' },
  routeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  timeBox: { flex: 1 },
  rightAlign: { alignItems: 'flex-end' },
  time: { fontSize: 20, fontWeight: '700', color: '#1a1a1a' },
  location: { fontSize: 11, color: '#888', marginTop: 2 },
  midCol: { flex: 1, alignItems: 'center', paddingHorizontal: 4 },
  duration: { fontSize: 11, color: '#888', marginBottom: 4 },
  routeLine: { flexDirection: 'row', alignItems: 'center', width: '90%' },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
  },
  dashedLine: { flex: 1, height: 1, backgroundColor: '#ccc', marginHorizontal: 3 },
  stops: { fontSize: 11, color: '#34C759', fontWeight: '600', marginTop: 4 },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  stars: { color: '#FFD60A', fontSize: 14, letterSpacing: 1 },
  rating: { fontSize: 13, color: '#666' },
  amenitiesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  chip: {
    backgroundColor: '#EBF5FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  chipText: { fontSize: 12, color: '#007AFF', fontWeight: '500' },
  bookBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  bookBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
