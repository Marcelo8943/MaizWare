import React from 'react';
import { DimensionValue, StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

export type DayDetail = {
  day: string;
  value: number;
};

type DayDetailListProps = {
  details?: DayDetail[];
};

const defaultDayDetails: DayDetail[] = [
  { day: 'L', value: 0 },
  { day: 'M', value: 0 },
  { day: 'X', value: 0 },
  { day: 'J', value: 0 },
  { day: 'V', value: 0 },
  { day: 'S', value: 0 },
  { day: 'D', value: 0 },
];

const fontFamily = {
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

export function DayDetailList({ details = defaultDayDetails }: DayDetailListProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <Text style={[styles.title, { color: theme.text }]}>Detalle del Dia</Text>

      <View style={styles.list}>
        {details.map((item) => (
          <View key={item.day} style={styles.row}>
            <Text style={[styles.day, { color: theme.mutedText }]}>{item.day}</Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${item.value * 10}%` as DimensionValue },
                ]}
              />
            </View>
            <Text style={[styles.value, { color: theme.text }]}>{item.value}</Text>
          </View>
        ))}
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
  title: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  list: {
    gap: 13,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  day: {
    width: 20,
    color: palette.inputText,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  track: {
    flex: 1,
    height: 8,
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: 'rgba(0, 180, 216, 0.22)',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: palette.title,
  },
  value: {
    width: 20,
    textAlign: 'right',
    color: palette.navy,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
});
