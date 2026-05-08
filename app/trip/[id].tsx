import { useLocalSearchParams, router } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

// Deep link handler: travelapp://trip/Paris2026
// Routes to /trip-details?tripId=Paris2026
export default function TripDeepLink() {
  const { id } = useLocalSearchParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      router.replace({ pathname: '/trip-details', params: { tripId: id } });
    } else {
      router.replace('/(drawer)/(tabs)/trips');
    }
  }, [id]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
