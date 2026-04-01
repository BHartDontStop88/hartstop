import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';

function RootLayoutContent() {
  const { theme, isDark } = useTheme();

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar style={isDark ? "light" : "dark"} backgroundColor={theme.background} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.surface },
          headerTintColor: theme.textPrimary,
          headerTitleStyle: { fontWeight: '700', fontSize: 17, color: theme.textPrimary },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="question/[id]"
          options={{
            title: 'Question',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: theme.surface },
          }}
        />
        <Stack.Screen
          name="test"
          options={{
            title: 'Test Session',
            headerBackTitle: 'Exit',
            headerStyle: { backgroundColor: theme.surface },
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="flashcard/[id]"
          options={{
            title: 'Study Session',
            headerBackTitle: 'Back',
            headerStyle: { backgroundColor: theme.surface },
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutContent />
    </ThemeProvider>
  );
}
// replaced above
