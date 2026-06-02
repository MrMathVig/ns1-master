import React from 'react'
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import type { NativeStackNavigationProp } from '@react-navigation/native-stack'
import Text from '../components/ui/Text'
import BranchHeader from '../components/ui/BranchHeader'
import { colors } from '../constants/colors'
import type { GradePortalParamList } from '../navigation/GradePortalNavigator'

type NavProp = NativeStackNavigationProp<GradePortalParamList>

interface Tile {
  title: string
  description: string
  icon: React.ComponentProps<typeof Ionicons>['name']
  iconColor: string
  screen?: keyof GradePortalParamList
  soon?: boolean
}

const TILES: Tile[] = [
  {
    title: 'Report Card',
    description: 'Grades & letter grades',
    icon: 'clipboard-outline',
    iconColor: colors.primary,
    screen: 'GradeViewer',
  },
  {
    title: 'Transcript',
    description: 'Credits & GPA history',
    icon: 'document-text-outline',
    iconColor: colors.info,
    screen: 'Transcript',
  },
  {
    title: 'Class Schedule',
    description: 'Your class periods',
    icon: 'time-outline',
    iconColor: colors.warning,
    screen: 'ClassSchedule',
  },
  {
    title: 'What-If Calculator',
    description: 'Simulate grade changes',
    icon: 'calculator-outline',
    iconColor: colors.success,
    screen: 'Simulator',
  },
  {
    title: 'Contact Teachers',
    description: 'Email your teachers',
    icon: 'mail-outline',
    iconColor: colors.orange,
    screen: 'ContactTeachers',
  },
  {
    title: 'Progress Report',
    description: 'Interim grades',
    icon: 'bar-chart-outline',
    iconColor: '#BC8CFF',
    soon: true,
  },
]

export default function GradePortalDashboard(): React.JSX.Element {
  const navigation = useNavigation<NavProp>()

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <BranchHeader />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="heading" style={styles.title}>Grade Portal</Text>
        <View style={styles.grid}>
          {TILES.map(tile => (
            <TouchableOpacity
              key={tile.title}
              style={styles.tile}
              onPress={() => {
                if (tile.soon) {
                  Alert.alert('Coming Soon', 'This feature is coming in Phase 2!')
                } else if (tile.screen) {
                  navigation.navigate(tile.screen)
                }
              }}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel={tile.title}
            >
              <View style={[styles.iconCircle, { backgroundColor: tile.iconColor + '26' }]}>
                <Ionicons name={tile.icon} size={24} color={tile.iconColor} />
              </View>
              <Text variant="h3" style={styles.tileTitle}>{tile.title}</Text>
              <Text variant="caption" style={styles.tileDesc}>{tile.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: { marginBottom: 20 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tile: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: { marginTop: 10 },
  tileDesc: { marginTop: 4 },
})
