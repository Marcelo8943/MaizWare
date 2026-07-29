import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

const defaultWeeklyPoints = [38, 42, 34, 47, 43, 52, 49];
const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

type ProgressCardProps = {
  average?: string;
  bestDay?: string;
  streak?: string;
  weeklyValues?: number[];
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

export function ProgressCard({
  average = '7.3',
  bestDay = 'Sab',
  streak = '7 dias',
  weeklyValues = defaultWeeklyPoints,
}: ProgressCardProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Progreso Semanal</Text>
          <Text style={[styles.subtitle, { color: theme.mutedText }]}>
            Tendencia emocional
          </Text>
        </View>

        <View style={[styles.trendPill, { backgroundColor: theme.softSurface }]}>
          <MaterialCommunityIcons
            name="chart-line-variant"
            color={palette.ctaEnd}
            size={15}
          />
          <Text style={styles.trendText}>+12%</Text>
        </View>
      </View>

      <View style={styles.chart}>
        {weeklyValues.map((point, index) => (
          <View
            key={`${days[index] ?? index}-${point}`}
            style={[
              styles.chartBar,
              {
                height: point,
                marginTop: Math.max(0, 58 - point),
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.dayRow}>
        {days.map((day) => (
          <Text key={day} style={[styles.dayText, { color: theme.mutedText }]}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{average}</Text>
          <Text style={[styles.metricLabel, { color: theme.mutedText }]}>Promedio</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{bestDay}</Text>
          <Text style={[styles.metricLabel, { color: theme.mutedText }]}>Mejor dia</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{streak}</Text>
          <Text style={[styles.metricLabel, { color: theme.mutedText }]}>Racha</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    padding: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 14,
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  trendPill: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 16,
    paddingHorizontal: 12,
  },
  trendText: {
    color: palette.ctaEnd,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  chart: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 2,
  },
  chartBar: {
    width: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: palette.ctaEnd,
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 2,
  },
  dayText: {
    width: 24,
    textAlign: 'center',
    fontFamily: fontFamily.medium,
    fontSize: 11,
    lineHeight: 15,
  },
  metrics: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
  },
  metric: {
    flex: 1,
    alignItems: 'center',
  },
  metricValue: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  metricLabel: {
    marginTop: 4,
    fontFamily: fontFamily.regular,
    fontSize: 11,
    lineHeight: 15,
  },
  divider: {
    width: 1,
    height: 42,
    backgroundColor: 'rgba(0, 119, 182, 0.12)',
  },
});
