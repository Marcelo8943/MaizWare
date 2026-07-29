import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';
import { MoodObservation } from '@/services/moodStats';

const defaultObservations: MoodObservation[] = [
  {
    iconName: 'chart-timeline-variant',
    text: 'Aun no hay registros. El progreso empezara en cero hasta que registres tu primer estado de animo.',
  },
];

type ObservationsCardProps = {
  observations?: MoodObservation[];
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  bold: 'PlusJakartaSans_700Bold',
};

export function ObservationsCard({ observations = defaultObservations }: ObservationsCardProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.surface }]}>
      <Text style={[styles.title, { color: theme.text }]}>Observaciones</Text>

      <View style={styles.list}>
        {observations.map((observation) => (
          <View key={observation.text} style={styles.row}>
            <MaterialCommunityIcons
              name={observation.iconName}
              color={palette.ctaEnd}
              size={19}
            />
            <Text style={[styles.text, { color: theme.mutedText }]}>{observation.text}</Text>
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
    gap: 14,
    marginTop: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  text: {
    flex: 1,
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 17,
  },
});
