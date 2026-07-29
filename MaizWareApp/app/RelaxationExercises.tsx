import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/ui/BackButton';
import { BottomTabs } from '@/components/ui/BottomTabs';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { palette } from '@/constants/Colors';
import { useAppTheme } from '@/context/ThemeContext';

type ExerciseCardProps = {
  title: string;
  subtitle: string;
  description: string;
  time: string;
  iconName: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
};

const exercises: ExerciseCardProps[] = [
  {
    title: 'Mindfulness',
    subtitle: 'Conciencia plena',
    description: 'Enfoca tu atencion en el momento presente sin juzgar.',
    time: '10 min',
    iconName: 'brain',
  },
  {
    title: 'Respiracion',
    subtitle: 'Tecnica 4-7-8',
    description: 'Inhala 4 seg, reten 7 seg, exhala 8 seg para calmar el sistema nervioso.',
    time: '5 min',
    iconName: 'weather-windy',
  },
  {
    title: 'Relajacion Muscular',
    subtitle: 'Tension progresiva',
    description: 'Tensa y suelta cada grupo muscular para liberar tension corporal acumulada.',
    time: '15 min',
    iconName: 'lightning-bolt-outline',
  },
  {
    title: 'Visualizacion',
    subtitle: 'Guia imaginativa',
    description: 'Imagina un lugar seguro y tranquilo con todos tus sentidos activos.',
    time: '10 min',
    iconName: 'eye-outline',
  },
];

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

function ExerciseCard({
  title,
  subtitle,
  description,
  time,
  iconName,
}: ExerciseCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.iconShell}>
          <MaterialCommunityIcons name={iconName} color={palette.title} size={26} />
        </View>
        <View style={styles.timePill}>
          <Text style={styles.timeText}>{time}</Text>
        </View>
      </View>

      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
      <Text style={styles.cardDescription}>{description}</Text>

      <View style={styles.cardActions}>
        <SecondaryButton
          title="Pasos"
          accessibilityRole="button"
          iconName="chevron-down"
          style={styles.cardButton}
        />

        <PrimaryButton
          title="Iniciar"
          accessibilityRole="button"
          iconName="play"
          style={styles.cardButton}
          contentStyle={styles.startButtonContent}
          textStyle={styles.startText}
        />
      </View>
    </View>
  );
}

export default function RelaxationExercises() {
  const { width } = useWindowDimensions();
  const { theme } = useAppTheme();

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    ...Ionicons.font,
    ...MaterialCommunityIcons.font,
  });

  if (!fontsLoaded) {
    return null;
  }

  const contentWidth = Math.min(width, 390);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={[styles.screen, { maxWidth: contentWidth, backgroundColor: theme.background }]}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <BackButton />
            <View style={styles.headerSpacer} />
          </View>

          <View>
            <Text style={[styles.eyebrow, { color: theme.mutedText }]}>BIENESTAR - HOY</Text>
            <Text style={styles.title}>Ejercicios de{'\n'}Relajacion</Text>
            <Text style={[styles.subtitle, { color: theme.mutedText }]}>Elige un ejercicio y comienza ahora mismo</Text>
          </View>

          <View style={styles.grid}>
            {exercises.map((exercise) => (
              <ExerciseCard
                key={exercise.title}
                title={exercise.title}
                subtitle={exercise.subtitle}
                description={exercise.description}
                time={exercise.time}
                iconName={exercise.iconName}
              />
            ))}
          </View>

          <View style={styles.dailySessionCard}>
            <View>
              <Text style={styles.dailyLabel}>Sesion del dia</Text>
              <Text style={styles.dailyTitle}>Completa 2 ejercicios hoy</Text>
            </View>
            <View style={styles.dailyIcon}>
              <MaterialCommunityIcons name="chart-line-variant" color={palette.white} size={22} />
            </View>
          </View>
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
  headerSpacer: {
    width: 42,
    height: 42,
  },
  eyebrow: {
    color: palette.mutedText,
    fontFamily: fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  title: {
    marginTop: 4,
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 23,
    lineHeight: 30,
  },
  subtitle: {
    marginTop: 6,
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    paddingHorizontal: 2,
  },
  card: {
    width: '47.5%',
    minHeight: 246,
    borderRadius: 24,
    backgroundColor: palette.white,
    padding: 16,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  iconShell: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: palette.background,
  },
  timePill: {
    minHeight: 26,
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: palette.background,
    paddingHorizontal: 10,
  },
  timeText: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 11,
    lineHeight: 15,
  },
  cardTitle: {
    marginTop: 16,
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 15,
    lineHeight: 20,
  },
  cardSubtitle: {
    marginTop: 2,
    color: palette.title,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  cardDescription: {
    flex: 1,
    marginTop: 12,
    color: palette.mutedText,
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 12,
  },
  cardButton: {
    width: 68,
    minHeight: 34,
    borderRadius: 17,
  },
  startButtonContent: {
    minHeight: 34,
    gap: 4,
    paddingHorizontal: 8,
  },
  startText: {
    color: palette.white,
    fontFamily: fontFamily.bold,
    fontSize: 11,
    lineHeight: 15,
  },
  dailySessionCard: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 24,
    backgroundColor: palette.title,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
  },
  dailyLabel: {
    color: palette.white,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  dailyTitle: {
    marginTop: 4,
    color: palette.white,
    fontFamily: fontFamily.extraBold,
    fontSize: 15,
    lineHeight: 20,
  },
  dailyIcon: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
  },
});
