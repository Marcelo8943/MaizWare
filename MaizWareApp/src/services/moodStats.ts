import { MaterialCommunityIcons } from '@expo/vector-icons';
import type React from 'react';

import { MoodEntryDto } from '@/services/moodEntriesService';

const weekDays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const dayLabels = ['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado'];

export type MoodStats = {
  average: string;
  bestDay: string;
  streak: string;
  chartValues: number[];
  barHeights: number[];
  dayDetails: { day: string; value: number }[];
  observations: MoodObservation[];
};

export type MoodObservation = {
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  text: string;
};

export function buildMoodStats(entries: MoodEntryDto[]): MoodStats {
  const chartValues = [0, 0, 0, 0, 0, 0, 0];
  const sortedEntries = [...entries].sort(
    (a, b) =>
      new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime(),
  );

  sortedEntries.forEach((entry) => {
    const dayIndex = (new Date(entry.registeredAt).getDay() + 6) % 7;
    chartValues[dayIndex] = Math.max(chartValues[dayIndex], entry.intensity);
  });

  const nonZeroValues = chartValues.filter((value) => value > 0);
  const averageValue =
    nonZeroValues.length > 0
      ? nonZeroValues.reduce((sum, value) => sum + value, 0) / nonZeroValues.length
      : 0;

  const bestEntry = sortedEntries.reduce<MoodEntryDto | null>((best, entry) => {
    if (!best || entry.intensity > best.intensity) {
      return entry;
    }

    return best;
  }, null);

  const dayDetails = chartValues.map((value, index) => ({
    day: weekDays[index],
    value,
  }));
  const bestValue = bestEntry?.intensity ?? 0;

  return {
    average: averageValue ? averageValue.toFixed(1) : '0.0',
    bestDay: bestEntry
      ? dayLabels[new Date(bestEntry.registeredAt).getDay()]
      : '-',
    streak: `${nonZeroValues.length} dias`,
    chartValues,
    barHeights: chartValues.map((value) => (value > 0 ? Math.max(8, value * 6) : 0)),
    dayDetails,
    observations: buildObservations(sortedEntries, bestEntry, bestValue, nonZeroValues.length),
  };
}

function buildObservations(
  entries: MoodEntryDto[],
  bestEntry: MoodEntryDto | null,
  bestValue: number,
  registeredDays: number,
): MoodObservation[] {
  if (entries.length === 0) {
    return [
      {
        iconName: 'chart-timeline-variant',
        text: 'Aun no hay registros. El progreso empezara en cero hasta que registres tu primer estado de animo.',
      },
      {
        iconName: 'calendar-check-outline',
        text: 'Cuando registres un estado, MaizWare lo ubicara en el dia real de la semana.',
      },
    ];
  }

  const latestEntry = entries[entries.length - 1];
  const latestDay = dayLabels[new Date(latestEntry.registeredAt).getDay()];
  const observations: MoodObservation[] = [
    {
      iconName: 'calendar-check-outline',
      text: `Tu ultimo registro fue el ${latestDay}: ${latestEntry.emotionName} con intensidad ${latestEntry.intensity}/10.`,
    },
  ];

  if (bestEntry) {
    observations.push({
      iconName: 'medal-outline',
      text: `Tu mejor registro fue ${bestEntry.emotionName} con ${bestValue}/10 el ${dayLabels[new Date(bestEntry.registeredAt).getDay()]}.`,
    });
  }

  observations.push({
    iconName: 'weather-sunny',
    text: `Tienes ${registeredDays} ${registeredDays === 1 ? 'dia' : 'dias'} con actividad real esta semana.`,
  });

  return observations;
}
