import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { MOCK_SAVED_PLACES } from '@/constants/mockData';

const TYPE_ICONS: Record<string, string> = {
  Landmark: '🗽',
  Restaurant: '🍽️',
  Temple: '⛩️',
  Nature: '🌿',
  Hotel: '🏨',
  Beach: '🏖️',
};

export default function SavedPlacesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={MOCK_SAVED_PLACES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Text style={styles.icon}>{TYPE_ICONS[item.type] ?? '📌'}</Text>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.address}>{item.address}</Text>
              <Text style={styles.type}>{item.type}</Text>
            </View>
            <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={styles.remove}>✕</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📍</Text>
            <Text style={styles.emptyText}>No saved places yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f8f8f8' },
  list: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },
  icon: { fontSize: 28, marginRight: 14 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  address: { fontSize: 13, color: '#888', marginTop: 2 },
  type: { fontSize: 12, color: '#007AFF', fontWeight: '500', marginTop: 4 },
  remove: { fontSize: 18, color: '#ccc', padding: 4 },
  empty: { alignItems: 'center', marginTop: 60 },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#aaa' },
});
