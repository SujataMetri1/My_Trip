import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { DayPlan, ActivityType } from '@/constants/mockData';

const TYPE_ICONS: Record<ActivityType, string> = {
  flight:    '✈️',
  hotel:     '🏨',
  activity:  '🎯',
  food:      '🍽️',
  transport: '🚌',
};

const TYPE_COLORS: Record<ActivityType, string> = {
  flight:    '#007AFF',
  hotel:     '#FF9500',
  activity:  '#34C759',
  food:      '#FF3B30',
  transport: '#AF52DE',
};

interface ItineraryTimelineProps {
  day: DayPlan;
}

export function ItineraryTimeline({ day }: ItineraryTimelineProps) {
  return (
    <View style={styles.container}>
      {/* Day header */}
      <View style={styles.dayHeader}>
        <View style={styles.dayBadge}>
          <Text style={styles.dayNumber}>Day {day.day}</Text>
        </View>
        <Text style={styles.dayDate}>{day.date}</Text>
        <Text style={styles.activityCount}>{day.activities.length} activities</Text>
      </View>

      {/* Activities */}
      {day.activities.map((activity, index) => {
        const isLast = index === day.activities.length - 1;
        const color = TYPE_COLORS[activity.type];

        return (
          <View key={activity.id} style={styles.activityRow}>
            {/* Left: timeline line + dot */}
            <View style={styles.timelineCol}>
              <View style={[styles.dot, { backgroundColor: color }]} />
              {!isLast && <View style={styles.line} />}
            </View>

            {/* Right: content card */}
            <View style={[styles.activityCard, isLast && styles.lastCard]}>
              <View style={styles.activityTopRow}>
                <Text style={styles.time}>{activity.time}</Text>
                <View style={[styles.typeBadge, { backgroundColor: color + '18' }]}>
                  <Text style={styles.typeIcon}>{TYPE_ICONS[activity.type]}</Text>
                  <Text style={[styles.typeName, { color }]}>
                    {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
                  </Text>
                </View>
              </View>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              {activity.description ? (
                <Text style={styles.activityDesc}>{activity.description}</Text>
              ) : null}
              {activity.location ? (
                <Text style={styles.activityLocation}>📍 {activity.location}</Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingHorizontal: 16,
    backgroundColor: '#f8f8f8',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    gap: 8,
  },
  dayBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  dayNumber: { fontSize: 13, fontWeight: '700', color: '#fff' },
  dayDate: { flex: 1, fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
  activityCount: { fontSize: 12, color: '#aaa' },
  activityRow: { flexDirection: 'row' },
  timelineCol: { width: 44, alignItems: 'center', paddingTop: 18 },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: '#e8e8e8',
    marginVertical: 2,
  },
  activityCard: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  lastCard: { borderBottomWidth: 0 },
  activityTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  time: { fontSize: 13, fontWeight: '700', color: '#888' },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 3,
  },
  typeIcon: { fontSize: 11 },
  typeName: { fontSize: 11, fontWeight: '600' },
  activityTitle: { fontSize: 15, fontWeight: '700', color: '#1a1a1a', marginBottom: 3 },
  activityDesc: { fontSize: 13, color: '#666', lineHeight: 18, marginBottom: 4 },
  activityLocation: { fontSize: 12, color: '#999' },
});
