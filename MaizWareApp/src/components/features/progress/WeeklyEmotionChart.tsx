import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { DimensionValue, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

const defaultWeeklyValues = [0, 0, 0, 0, 0, 0, 0];
const weekDays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const maxValue = 10;

type WeeklyEmotionChartProps = {
  values?: number[];
  average?: string;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

export function WeeklyEmotionChart({
  values = defaultWeeklyValues,
  average = '0.0',
}: WeeklyEmotionChartProps) {
  const { theme } = useAppTheme();
  const bestValue = Math.max(...values);

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Tendencia Emocional</Text>
          <Text style={[styles.subtitle, { color: theme.mutedText }]}>Escala del 1 al 10</Text>
        </View>

        <View style={[styles.trendPill, { backgroundColor: theme.softSurface }]}>
          <MaterialCommunityIcons name="chart-line-variant" color={palette.title} size={15} />
          <Text style={styles.trendText}>+18%</Text>
        </View>
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.stateDot]} />
          <Text style={[styles.legendText, { color: theme.mutedText }]}>Estado</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, styles.bestDot]} />
          <Text style={[styles.legendText, { color: theme.mutedText }]}>Mejor dia</Text>
        </View>
      </View>

      <View style={styles.chartFrame}>
        <View style={styles.yAxis}>
          <Text style={styles.axisLabel}>10</Text>
          <Text style={styles.axisLabel}>5</Text>
          <Text style={styles.axisLabel}>0</Text>
        </View>

        <View style={styles.chartArea}>
          <View style={[styles.gridLine, styles.gridLineTop]} />
          <View style={[styles.gridLine, styles.gridLineMiddle]} />

          <View style={styles.barsRow}>
            {values.map((value, index) => {
              const isBestDay = value > 0 && value === bestValue;
              const heightPercent = `${(value / maxValue) * 100}%` as DimensionValue;

              return (
                <View key={`${weekDays[index] ?? index}-${value}`} style={styles.barColumn}>
                  <View
                    style={[
                      styles.bar,
                      { height: heightPercent },
                      isBestDay && styles.bestBar,
                    ]}
                  />
                </View>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.dayRow}>
        {weekDays.map((day) => (
          <Text key={day} style={[styles.dayLabel, { color: theme.mutedText }]}>
            {day}
          </Text>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.footerLine} />
        <Text style={[styles.footerText, { color: theme.mutedText }]}>
          Promedio semanal: {average}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    backgroundColor: palette.white,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 14,
  },
  title: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  subtitle: {
    marginTop: 5,
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  trendPill: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 16,
    backgroundColor: palette.background,
    paddingHorizontal: 12,
  },
  trendText: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 2,
  },
  stateDot: {
    backgroundColor: palette.title,
  },
  bestDot: {
    backgroundColor: palette.border,
  },
  legendText: {
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 10,
    lineHeight: 14,
  },
  chartFrame: {
    height: 116,
    flexDirection: 'row',
    marginTop: 18,
  },
  yAxis: {
    width: 24,
    justifyContent: 'space-between',
    paddingBottom: 2,
  },
  axisLabel: {
    color: 'rgba(116, 103, 165, 0.36)',
    fontFamily: fontFamily.medium,
    fontSize: 10,
    lineHeight: 12,
  },
  chartArea: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  gridLine: {
    position: 'absolute',
    right: 0,
    left: 0,
    borderTopWidth: 1,
    borderStyle: 'dashed',
    borderTopColor: 'rgba(0, 180, 216, 0.48)',
  },
  gridLineTop: {
    top: 26,
  },
  gridLineMiddle: {
    top: 68,
    opacity: 0.16,
  },
  barsRow: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  barColumn: {
    width: 18,
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: palette.title,
    opacity: 0.78,
  },
  bestBar: {
    backgroundColor: palette.border,
    opacity: 1,
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingLeft: 24,
  },
  dayLabel: {
    width: 18,
    textAlign: 'center',
    color: palette.inputText,
    fontFamily: fontFamily.bold,
    fontSize: 11,
    lineHeight: 15,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 20,
  },
  footerLine: {
    width: 24,
    height: 1,
    backgroundColor: palette.border,
  },
  footerText: {
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 11,
    lineHeight: 15,
  },
});
