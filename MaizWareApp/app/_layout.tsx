import { Stack } from 'expo-router';

import { AuthProvider } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="home" />
          <Stack.Screen name="chat" />
          <Stack.Screen name="help-centers" />
          <Stack.Screen name="RelaxationExercises" />
          <Stack.Screen name="ProgressScreen" />
          <Stack.Screen name="Profile" />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}
