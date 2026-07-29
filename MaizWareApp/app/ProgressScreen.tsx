import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DayDetailList } from '@/components/features/progress/DayDetailList';
import { ObservationsCard } from '@/components/features/progress/ObservationsCard';
import { ProgressStatCard } from '@/components/features/progress/ProgressStatCard';
import { WeeklyEmotionChart } from '@/components/features/progress/WeeklyEmotionChart';
import { BackButton } from '@/components/ui/BackButton';
import { BottomTabs } from '@/components/ui/BottomTabs';
import { palette } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';
import { MoodEntryDto, moodEntriesService } from '@/services/moodEntriesService';
import { buildMoodStats } from '@/services/moodStats';

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

export default function ProgressScreen() {
  const { width } = useWindowDimensions();
  const { theme } = useAppTheme();
  const { currentUserId } = useAuth();
  const activeUserId = currentUserId ?? 1;
  const [moodEntries, setMoodEntries] = useState<MoodEntryDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    ...MaterialCommunityIcons.font,
  });

  const contentWidth = Math.min(width, 390);
  const moodStats = useMemo(() => buildMoodStats(moodEntries), [moodEntries]);
  const stats = [
    { label: 'Promedio', value: moodStats.average, iconName: 'chart-line-variant' },
    { label: 'Mejor dia', value: moodStats.bestDay, iconName: 'medal-outline' },
    { label: 'Racha', value: moodStats.streak, iconName: 'fire' },
  ] as const;

  useEffect(() => {
    let isMounted = true;

    async function loadMoodEntries() {
      try {
        setIsLoading(true);
        setErrorMessage('');
        const response = await moodEntriesService.getUserMoodEntries(activeUserId);

        if (isMounted) {
          setMoodEntries(response);
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : 'No se pudo cargar el progreso.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMoodEntries();

    return () => {
      isMounted = false;
    };
  }, [activeUserId]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={[styles.screen, { maxWidth: contentWidth, backgroundColor: theme.background }]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <BackButton />

            <View style={styles.headerTitleGroup}>
              <Text style={[styles.headerTitle, { color: theme.text }]}>Progreso Semanal</Text>
              <Text style={[styles.headerSubtitle, { color: theme.mutedText }]}>23 jun - 29 jun, 2025</Text>
            </View>

            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.weekSwitch}>
            <Pressable
              accessibilityRole="button"
              style={[styles.weekPillActive, { backgroundColor: theme.surface }]}
            >
              <MaterialCommunityIcons name="calendar-blank-outline" color={palette.title} size={16} />
              <Text style={styles.weekTextActive}>Esta semana</Text>
            </Pressable>
            <Text style={styles.weekDivider}>{'>'}</Text>
            <Text style={[styles.weekTextMuted, { color: theme.mutedText }]}>Semana pasada</Text>
          </View>

          {isLoading ? (
            <View style={[styles.statusCard, { backgroundColor: theme.surface }]}>
              <ActivityIndicator color={palette.title} />
              <Text style={[styles.statusText, { color: theme.mutedText }]}>
                Cargando progreso desde MaizWareAPI...
              </Text>
            </View>
          ) : null}

          {errorMessage ? (
            <View style={[styles.statusCard, { backgroundColor: theme.surface }]}>
              <Text style={[styles.statusText, { color: theme.mutedText }]}>
                {errorMessage}
              </Text>
            </View>
          ) : null}

          <WeeklyEmotionChart
            values={moodStats.chartValues}
            average={moodStats.average}
          />

          <View style={styles.statsGrid}>
            {stats.map((stat) => (
              <ProgressStatCard
                key={stat.label}
                iconName={stat.iconName}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </View>

          <DayDetailList details={moodStats.dayDetails} />
          <ObservationsCard observations={moodStats.observations} />
        </ScrollView>

        <BottomTabs />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: palette.background,
  },
  screen: {
    width: '100%',
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 108,
    gap: 18,
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: palette.white,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  headerSpacer: {
    width: 42,
    height: 42,
  },
  headerTitleGroup: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  headerTitle: {
    color: palette.navy,
    fontFamily: fontFamily.extraBold,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
  },
  headerSubtitle: {
    marginTop: 2,
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'center',
  },
  weekSwitch: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: -4,
  },
  weekPillActive: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: 17,
    backgroundColor: palette.white,
    paddingHorizontal: 16,
  },
  weekTextActive: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  weekDivider: {
    color: 'rgba(116, 103, 165, 0.42)',
    fontFamily: fontFamily.medium,
    fontSize: 18,
    lineHeight: 22,
  },
  weekTextMuted: {
    color: 'rgba(116, 103, 165, 0.48)',
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statusCard: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 24,
    paddingHorizontal: 16,
  },
  statusText: {
    flex: 1,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
});
