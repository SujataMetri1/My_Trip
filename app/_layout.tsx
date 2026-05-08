import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  // Anchor to the drawer group so deep links load into the correct navigator
  anchor: '(drawer)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Login screen — first screen in the stack flow */}
        <Stack.Screen name="index" options={{ headerShown: false }} />

        {/* Main app: Drawer → Tabs */}
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />

        {/* Stack screens pushed on top */}
        <Stack.Screen
          name="trip-details"
          options={{ title: 'Trip Details', headerBackTitle: 'Back' }}
        />
        <Stack.Screen
          name="booking-confirmation"
          options={{ title: 'Booking', headerBackTitle: 'Trip' }}
        />

        {/* Search results */}
        <Stack.Screen
          name="search-results"
          options={{ title: 'Search Results', headerBackTitle: 'Search' }}
        />

        {/* Itinerary detail — per trip timeline */}
        <Stack.Screen
          name="itinerary/[tripId]"
          options={{ title: 'Itinerary', headerBackTitle: 'Back' }}
        />

        {/* Deep link handler: travelapp://trip/Paris2026 */}
        <Stack.Screen name="trip/[id]" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
