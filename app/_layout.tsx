import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { pixelatedBrownTheme } from '../theme';

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTintColor: pixelatedBrownTheme.colors.textLight,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          backgroundColor: '#492d19',
          borderTopColor: '#8B4513',
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: pixelatedBrownTheme.colors.textLight,
        tabBarInactiveTintColor: '#745b49',
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          headerTitle: () => <Text style={{ color: pixelatedBrownTheme.colors.textLight, fontSize: 20, fontWeight: 'bold' }}>Birthday Gift</Text>,
        }} 
      />
      <Tabs.Screen 
        name="(pages)/message" 
        options={{ 
          title: 'Message',
          headerTitle: () => <Text style={{ color: pixelatedBrownTheme.colors.textLight, fontSize: 20, fontWeight: 'bold' }}>Special Message</Text>,
        }} 
      />
      <Tabs.Screen 
        name="(pages)/gallery" 
        options={{ 
          title: 'Gallery',
          headerTitle: () => <Text style={{ color: pixelatedBrownTheme.colors.textLight, fontSize: 20, fontWeight: 'bold' }}>Photo Gallery</Text>,
        }} 
      />
      <Tabs.Screen 
        name="(pages)/song" 
        options={{ 
          title: 'Song',
          headerTitle: () => <Text style={{ color: pixelatedBrownTheme.colors.textLight, fontSize: 20, fontWeight: 'bold' }}>Dedicated Song</Text>,
        }} 
      />
    </Tabs>
  );
}
