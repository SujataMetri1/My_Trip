import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export type SearchType = 'flights' | 'hotels' | 'trains';

interface SearchBarProps {
  type: SearchType;
  onTypeChange: (type: SearchType) => void;
  from: string;
  to: string;
  date: string;
  onFromChange: (v: string) => void;
  onToChange: (v: string) => void;
  onDateChange: (v: string) => void;
  onSearch: () => void;
}

const TYPES: { key: SearchType; label: string; icon: string }[] = [
  { key: 'flights', label: 'Flights', icon: '✈️' },
  { key: 'hotels',  label: 'Hotels',  icon: '🏨' },
  { key: 'trains',  label: 'Trains',  icon: '🚆' },
];

export function SearchBar({
  type, onTypeChange,
  from, to, date,
  onFromChange, onToChange, onDateChange,
  onSearch,
}: SearchBarProps) {
  const isHotel = type === 'hotels';

  return (
    <View style={styles.container}>
      {/* Type selector */}
      <View style={styles.typeRow}>
        {TYPES.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.typeBtn, type === t.key && styles.activeTypeBtn]}
            onPress={() => onTypeChange(t.key)}
            activeOpacity={0.8}
          >
            <Text style={styles.typeIcon}>{t.icon}</Text>
            <Text style={[styles.typeLabel, type === t.key && styles.activeTypeLabel]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* From / To row */}
      <View style={styles.row}>
        <View style={styles.inputBox}>
          <Text style={styles.inputLabel}>{isHotel ? 'Destination' : 'From'}</Text>
          <TextInput
            style={styles.input}
            placeholder={isHotel ? 'Paris, France' : 'New York'}
            placeholderTextColor="#bbb"
            value={from}
            onChangeText={onFromChange}
          />
        </View>
        {!isHotel && (
          <>
            <Text style={styles.arrow}>→</Text>
            <View style={styles.inputBox}>
              <Text style={styles.inputLabel}>To</Text>
              <TextInput
                style={styles.input}
                placeholder="Paris"
                placeholderTextColor="#bbb"
                value={to}
                onChangeText={onToChange}
              />
            </View>
          </>
        )}
      </View>

      {/* Date */}
      <View style={styles.dateBox}>
        <Text style={styles.inputLabel}>{isHotel ? 'Check-in Date' : 'Date'}</Text>
        <TextInput
          style={styles.input}
          placeholder="Jun 15, 2026"
          placeholderTextColor="#bbb"
          value={date}
          onChangeText={onDateChange}
        />
      </View>

      <TouchableOpacity style={styles.searchBtn} onPress={onSearch} activeOpacity={0.85}>
        <Text style={styles.searchBtnText}>
          Search {TYPES.find((t) => t.key === type)?.label}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  typeRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  typeBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  activeTypeBtn: { backgroundColor: '#007AFF' },
  typeIcon: { fontSize: 18, marginBottom: 2 },
  typeLabel: { fontSize: 12, fontWeight: '600', color: '#666' },
  activeTypeLabel: { color: '#fff' },
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 10 },
  arrow: { fontSize: 18, color: '#ccc', paddingBottom: 12 },
  inputBox: { flex: 1 },
  dateBox: { marginBottom: 14 },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#aaa',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 15,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#ebebeb',
  },
  searchBtn: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  searchBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
