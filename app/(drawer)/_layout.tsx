import { Drawer } from 'expo-router/drawer';
import { DrawerContent } from '@/components/DrawerContent';

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="(tabs)" options={{ drawerLabel: 'Home', headerShown: false }} />
      <Drawer.Screen
        name="settings"
        options={{ drawerLabel: 'Settings', headerShown: true, title: 'Settings' }}
      />
      <Drawer.Screen
        name="saved-places"
        options={{ drawerLabel: 'Saved Places', headerShown: true, title: 'Saved Places' }}
      />
      <Drawer.Screen
        name="help"
        options={{ drawerLabel: 'Help', headerShown: true, title: 'Help' }}
      />
    </Drawer>
  );
}
