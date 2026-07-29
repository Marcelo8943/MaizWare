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
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/ui/BackButton';
import { BottomTabs } from '@/components/ui/BottomTabs';
import { SecondaryButton } from '@/components/ui/SecondaryButton';
import { palette } from '@/constants/Colors';

type HelpCenterCardProps = {
  name: string;
  specialty: string;
  distance: string;
  rating: string;
  reviews: string;
  featured?: boolean;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
  extraBold: 'PlusJakartaSans_800ExtraBold',
};

function MapPin({
  label,
  top,
  left,
  color,
}: {
  label: string;
  top: number;
  left: number;
  color: string;
}) {
  return (
    <View style={[styles.pinGroup, { top, left }]}>
      <Text style={styles.pinLabel}>{label}</Text>
      <View style={[styles.pin, { backgroundColor: color }]}>
        <Ionicons name="heart" color={palette.white} size={14} />
      </View>
    </View>
  );
}

function HelpCenterCard({
  name,
  specialty,
  distance,
  rating,
  reviews,
  featured = false,
}: HelpCenterCardProps) {
  return (
    <View style={[styles.centerCard, featured ? styles.featuredCard : styles.standardCard]}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleGroup}>
          <Text style={styles.centerName}>{name}</Text>
          <Text style={styles.centerMeta}>
            {specialty} • {distance}
          </Text>
        </View>

        {featured ? (
          <View style={styles.featuredBadge}>
            <Text style={styles.featuredText}>DESTACADO</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.ratingRow}>
        <Ionicons name="star" color="#FFA726" size={15} />
        <Text style={styles.ratingText}>{rating}</Text>
        <Text style={styles.reviewText}>({reviews} reviews)</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.routeButton, pressed && styles.pressed]}
      >
        <Text style={styles.routeButtonText}>Ver ruta</Text>
      </Pressable>
    </View>
  );
}

export default function HelpCentersScreen() {
  const { width } = useWindowDimensions();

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
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.screen, { maxWidth: contentWidth }]}>
        <View style={styles.header}>
          <BackButton style={styles.backButton} />
          <Text style={styles.headerTitle}>Centros de Ayuda</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.searchShell}>
            <Ionicons name="search" color={palette.title} size={21} />
            <TextInput
              placeholder="Buscar psicólogos o clínicas..."
              placeholderTextColor={palette.inputText}
              style={styles.searchInput}
            />
            <Ionicons name="options-outline" color={palette.title} size={22} />
          </View>

          <View style={styles.mapCard}>
            <View style={[styles.road, styles.roadOne]} />
            <View style={[styles.road, styles.roadTwo]} />
            <View style={[styles.road, styles.roadThree]} />
            <View style={[styles.park, styles.parkOne]} />
            <View style={[styles.park, styles.parkTwo]} />
            <View style={[styles.block, styles.blockOne]} />
            <View style={[styles.block, styles.blockTwo]} />
            <View style={[styles.block, styles.blockThree]} />
            <View style={[styles.river, styles.riverOne]} />
            <View style={[styles.river, styles.riverTwo]} />

            <MapPin label="Bienestar Integral" top={94} left={64} color={palette.navy} />
            <MapPin label="S.M. San José" top={36} left={224} color={palette.title} />
            <MapPin label="C. de Apoyo" top={120} left={246} color={palette.ctaEnd} />
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Centros de apoyo cercanos</Text>
            <SecondaryButton
              title="Ver todos"
              accessibilityRole="button"
              style={styles.viewAllButton}
              textStyle={styles.viewAllText}
            />
          </View>

          <View style={styles.centerList}>
            <HelpCenterCard
              featured
              name="Clínica de Bienestar Integral"
              specialty="Psicología y Apoyo Emocional"
              distance="A 1.2 km"
              rating="4.9"
              reviews="48"
            />
            <HelpCenterCard
              name="Centro de Salud Mental San José"
              specialty="Atención Psicológica 24/7"
              distance="A 2.5 km"
              rating="4.7"
              reviews="32"
            />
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
    backgroundColor: palette.white,
  },
  screen: {
    width: '100%',
    flex: 1,
    backgroundColor: palette.white,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(3, 4, 94, 0.06)',
    backgroundColor: palette.white,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: palette.white,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTitle: {
    flex: 1,
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 38,
    height: 38,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 112,
    gap: 18,
  },
  searchShell: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderWidth: 2,
    borderColor: palette.border,
    borderRadius: 24,
    backgroundColor: palette.white,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 0,
    color: palette.navy,
    fontFamily: fontFamily.regular,
    fontSize: 14,
  },
  mapCard: {
    height: 210,
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: '#EEF8F5',
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  road: {
    position: 'absolute',
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.86)',
  },
  roadOne: {
    top: 52,
    left: -22,
    width: 250,
    transform: [{ rotate: '21deg' }],
  },
  roadTwo: {
    top: 116,
    right: -36,
    width: 270,
    transform: [{ rotate: '-17deg' }],
  },
  roadThree: {
    top: 154,
    left: 28,
    width: 230,
    transform: [{ rotate: '9deg' }],
  },
  park: {
    position: 'absolute',
    borderRadius: 24,
    backgroundColor: 'rgba(171, 226, 188, 0.52)',
  },
  parkOne: {
    top: 18,
    left: 128,
    width: 70,
    height: 78,
  },
  parkTwo: {
    right: 8,
    bottom: 16,
    width: 88,
    height: 64,
  },
  block: {
    position: 'absolute',
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.54)',
  },
  blockOne: {
    top: 32,
    left: 24,
    width: 74,
    height: 48,
  },
  blockTwo: {
    top: 84,
    left: 172,
    width: 52,
    height: 42,
  },
  blockThree: {
    right: 34,
    top: 78,
    width: 56,
    height: 52,
  },
  river: {
    position: 'absolute',
    width: 180,
    height: 9,
    borderRadius: 5,
    backgroundColor: 'rgba(0, 180, 216, 0.18)',
  },
  riverOne: {
    top: 86,
    left: -22,
    transform: [{ rotate: '-26deg' }],
  },
  riverTwo: {
    bottom: 40,
    right: -18,
    transform: [{ rotate: '24deg' }],
  },
  pinGroup: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinLabel: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.navy,
    borderRadius: 9,
    backgroundColor: palette.white,
    color: palette.navy,
    fontFamily: fontFamily.bold,
    fontSize: 9,
    lineHeight: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  pin: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: palette.white,
    borderRadius: 14,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sectionTitle: {
    color: palette.navy,
    fontFamily: fontFamily.extraBold,
    fontSize: 16,
    lineHeight: 22,
  },
  viewAllButton: {
    minHeight: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
  },
  viewAllText: {
    fontSize: 12,
    lineHeight: 16,
  },
  centerList: {
    gap: 14,
  },
  centerCard: {
    borderRadius: 24,
    padding: 18,
  },
  featuredCard: {
    backgroundColor: palette.background,
    shadowColor: palette.title,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  standardCard: {
    borderWidth: 1.5,
    borderColor: palette.border,
    backgroundColor: palette.white,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardTitleGroup: {
    flex: 1,
  },
  centerName: {
    color: palette.navy,
    fontFamily: fontFamily.extraBold,
    fontSize: 15,
    lineHeight: 20,
  },
  centerMeta: {
    marginTop: 5,
    color: palette.title,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  featuredBadge: {
    borderRadius: 12,
    backgroundColor: 'rgba(0, 150, 199, 0.14)',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  featuredText: {
    color: palette.title,
    fontFamily: fontFamily.extraBold,
    fontSize: 9,
    lineHeight: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 9,
  },
  ratingText: {
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  reviewText: {
    color: palette.inputText,
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  routeButton: {
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    backgroundColor: palette.title,
    marginTop: 16,
  },
  pressed: {
    opacity: 0.76,
  },
  routeButtonText: {
    color: palette.white,
    fontFamily: fontFamily.bold,
    fontSize: 13,
    lineHeight: 18,
  },
});
