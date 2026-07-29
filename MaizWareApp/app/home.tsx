import { MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { useRouter } from 'expo-router';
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

import { EmotionOption, EmotionSelector } from '@/components/features/home/EmotionSelector';
import { ProgressCard } from '@/components/features/home/ProgressCard';
import { QuickActionCard } from '@/components/features/home/QuickActionCard';
import { BottomTabs } from '@/components/ui/BottomTabs';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { palette } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { useAppTheme } from '@/context/ThemeContext';
import { EmotionDto, MoodEntryDto, moodEntriesService } from '@/services/moodEntriesService';
import { buildMoodStats } from '@/services/moodStats';
import { UserDto, usersService } from '@/services/usersService';

const quickActions = [
  {
    title: 'Respiracion',
    subtitle: '5 min',
    iconName: 'weather-windy',
  },
  {
    title: 'Bitacora',
    subtitle: 'Escribe hoy',
    iconName: 'book-open-page-variant-outline',
  },
  {
    title: 'Tips',
    subtitle: 'Para sentirte mejor',
    iconName: 'lightbulb-on-outline',
  },
  {
    title: 'Ayuda',
    subtitle: 'Apoyo inmediato',
    iconName: 'hand-heart-outline',
  },
] as const;

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

const emotionEmojiByName: Record<string, string> = {
  Feliz: '🙂',
  Ansioso: '😰',
  Calmado: '😌',
  Triste: '😔',
};

function mapEmotion(emotion: EmotionDto): EmotionOption {
  return {
    id: emotion.emotionId,
    emoji: emotionEmojiByName[emotion.emotionName] ?? emotion.emoji ?? '🙂',
    label: emotion.emotionName,
  };
}

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { theme } = useAppTheme();
  const { currentUser, currentUserId } = useAuth();
  const activeUserId = currentUserId ?? 1;
  const [selectedEmotion, setSelectedEmotion] = useState('Feliz');
  const [user, setUser] = useState<UserDto | null>(currentUser);
  const [emotions, setEmotions] = useState<EmotionOption[]>([]);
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
  const goToExercises = () => router.push('/RelaxationExercises');
  const goToChat = () => router.push('/chat');
  const stats = useMemo(() => buildMoodStats(moodEntries), [moodEntries]);

  useEffect(() => {
    let isMounted = true;

    async function loadHomeData() {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const [userResponse, emotionsResponse, moodsResponse] = await Promise.all([
          usersService.getUser(activeUserId),
          moodEntriesService.getEmotions(),
          moodEntriesService.getUserMoodEntries(activeUserId),
        ]);

        if (!isMounted) {
          return;
        }

        setUser(userResponse);
        setEmotions(emotionsResponse.map(mapEmotion));
        setMoodEntries(moodsResponse);
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : 'No se pudo cargar la API.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadHomeData();

    return () => {
      isMounted = false;
    };
  }, [activeUserId]);

  const handleSelectEmotion = async (emotion: EmotionOption) => {
    setSelectedEmotion(emotion.label);

    if (!emotion.id) {
      return;
    }

    try {
      setErrorMessage('');
      const newEntry = await moodEntriesService.createMoodEntry({
        userId: activeUserId,
        emotionId: emotion.id,
        intensity: emotion.label === 'Feliz' || emotion.label === 'Calmado' ? 8 : 5,
        notes: `Registro rapido desde Home: ${emotion.label}`,
      });
      setMoodEntries((currentEntries) => [newEntry, ...currentEntries]);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'No se pudo registrar el estado.',
      );
    }
  };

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
            <View>
              <Text style={[styles.date, { color: theme.mutedText }]}>Jueves, 3 de julio</Text>
              <Text style={styles.greeting}>
                Hola, {user?.profile?.firstName ?? 'Sofia'}
              </Text>
            </View>
            <View style={styles.headerActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/Profile')}
                style={styles.avatarButton}
              >
                <Text style={styles.avatarText}>
                  {(user?.profile?.firstName ?? 'S').charAt(0).toUpperCase()}
                </Text>
              </Pressable>
            </View>
          </View>

          <EmotionSelector
            emotions={emotions.length > 0 ? emotions : undefined}
            selectedEmotion={selectedEmotion}
            onSelectEmotion={handleSelectEmotion}
          />

          {isLoading ? (
            <View style={[styles.statusCard, { backgroundColor: theme.surface }]}>
              <ActivityIndicator color={palette.title} />
              <Text style={[styles.statusText, { color: theme.mutedText }]}>
                Cargando datos de MaizWareAPI...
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

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Acciones Rapidas</Text>
            <SecondaryButton
              title="Ver todo"
              accessibilityRole="button"
              iconName="chevron-forward"
              style={styles.viewAllButton}
              onPress={goToExercises}
            />
          </View>

          <View style={styles.actionGrid}>
            {quickActions.map((action) => (
              <View key={action.title} style={styles.cardContainer}>
                <QuickActionCard
                  title={action.title}
                  subtitle={action.subtitle}
                  iconName={action.iconName}
                  onPress={goToExercises}
                />
              </View>
            ))}
          </View>

          <ProgressCard
            average={stats.average}
            bestDay={stats.bestDay}
            streak={stats.streak}
            weeklyValues={stats.barHeights}
          />
        </ScrollView>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir asistente de bienestar"
          onPress={goToChat}
          style={({ pressed }) => [styles.chatFab, pressed && styles.chatFabPressed]}
        >
          <MaterialCommunityIcons
            name="message-text-outline"
            color={palette.white}
            size={25}
          />
        </Pressable>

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  date: {
    color: palette.mutedText,
    fontFamily: fontFamily.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  greeting: {
    marginTop: 4,
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 23,
    lineHeight: 30,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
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
  avatarButton: {
    width: 46,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    backgroundColor: palette.title,
  },
  avatarText: {
    color: palette.white,
    fontFamily: fontFamily.extraBold,
    fontSize: 17,
    lineHeight: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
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
  sectionTitle: {
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 17,
    lineHeight: 23,
  },
  viewAllButton: {
    minHeight: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
    paddingHorizontal: 2,
  },
  cardContainer: {
    width: '47.5%',
    aspectRatio: 0.95,
  },
  chatFab: {
    position: 'absolute',
    right: 22,
    bottom: 96,
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 29,
    backgroundColor: palette.title,
    shadowColor: palette.title,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.24,
    shadowRadius: 16,
    elevation: 8,
  },
  chatFabPressed: {
    opacity: 0.76,
  },
});
