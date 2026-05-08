import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import type { ActivityType } from '@/constants/mockData';

export interface NewActivity {
  time: string;
  title: string;
  description: string;
  type: ActivityType;
  location: string;
}

interface AddActivityFormProps {
  onAdd: (activity: NewActivity) => void;
  onCancel: () => void;
}

const ACTIVITY_TYPES: { key: ActivityType; label: string; icon: string }[] = [
  { key: 'flight',    label: 'Flight',    icon: '✈️' },
  { key: 'hotel',     label: 'Hotel',     icon: '🏨' },
  { key: 'activity',  label: 'Activity',  icon: '🎯' },
  { key: 'food',      label: 'Food',      icon: '🍽️' },
  { key: 'transport', label: 'Transport', icon: '🚌' },
];

export function AddActivityForm({ onAdd, onCancel }: AddActivityFormProps) {
  const [type, setType] = useState<ActivityType>('activity');
  const [time, setTime] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    if (!time.trim() || !title.trim()) {
      setError('Time and Title are required.');
      return;
    }
    setError('');
    onAdd({ time, title, description, type, location });
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Add Activity</Text>

      {/* Type selector */}
      <Text style={styles.label}>Type</Text>
      <View style={styles.typeRow}>
        {ACTIVITY_TYPES.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.typeBtn, type === t.key && styles.activeTypeBtn]}
            onPress={() => setType(t.key)}
            activeOpacity={0.8}
          >
            <Text style={styles.typeIcon}>{t.icon}</Text>
            <Text style={[styles.typeLabel, type === t.key && styles.activeTypeLabel]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>
        Time <Text style={styles.required}>*</Text>
      </Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 09:00"
        placeholderTextColor="#bbb"
        value={time}
        onChangeText={(v) => { setTime(v); setError(''); }}
      />

      <Text style={styles.label}>
        Title <Text style={styles.required}>*</Text>
      </Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Visit Eiffel Tower"
        placeholderTextColor="#bbb"
        value={title}
        onChangeText={(v) => { setTitle(v); setError(''); }}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Additional details..."
        placeholderTextColor="#bbb"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Champ de Mars, Paris"
        placeholderTextColor="#bbb"
        value={location}
        onChangeText={setLocation}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.actions}>
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel} activeOpacity={0.7}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
          <Text style={styles.addText}>Add Activity</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 24, paddingBottom: 48 },
  heading: { fontSize: 22, fontWeight: '800', color: '#1a1a1a', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginTop: 14, marginBottom: 6 },
  required: { color: '#FF3B30' },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    gap: 5,
  },
  activeTypeBtn: { backgroundColor: '#007AFF' },
  typeIcon: { fontSize: 14 },
  typeLabel: { fontSize: 13, fontWeight: '500', color: '#555' },
  activeTypeLabel: { color: '#fff' },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  multiline: { height: 76, textAlignVertical: 'top' },
  error: { color: '#FF3B30', fontSize: 13, marginTop: 10 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 28 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  cancelText: { fontSize: 15, fontWeight: '600', color: '#666' },
  addBtn: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  addText: { fontSize: 15, fontWeight: '600', color: '#fff' },
});
