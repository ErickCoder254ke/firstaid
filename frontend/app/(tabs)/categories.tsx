import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import emergenciesData from '../../data/emergencies.json';

type Emergency = {
  id: string;
  title: string;
  category: string;
  isLifeThreatening: boolean;
};

type CategoryGroup = {
  category: string;
  emergencies: Emergency[];
  icon: string;
};

export default function CategoriesScreen() {
  const router = useRouter();
  const emergencies = emergenciesData as Emergency[];

  // Group emergencies by category
  const categories: CategoryGroup[] = React.useMemo(() => {
    const grouped: { [key: string]: Emergency[] } = {};
    
    emergencies.forEach((emergency) => {
      if (!grouped[emergency.category]) {
        grouped[emergency.category] = [];
      }
      grouped[emergency.category].push(emergency);
    });

    const categoryIcons: { [key: string]: string } = {
      'Bleeding': 'water',
      'Burns': 'flame',
      'Breathing': 'fitness',
      'Bones & Joints': 'body',
      'Critical': 'alert-circle',
      'Bites & Stings': 'bug',
      'Allergies': 'medical',
      'Poisoning': 'warning',
      'Head & Spine': 'skull',
      'Neurological': 'pulse',
    };

    return Object.keys(grouped).map((category) => ({
      category,
      emergencies: grouped[category],
      icon: categoryIcons[category] || 'medical',
    }));
  }, [emergencies]);

  const renderCategory = ({ item }: { item: CategoryGroup }) => (
    <View style={styles.categoryCard}>
      <View style={styles.categoryHeader}>
        <View style={styles.categoryIconContainer}>
          <Ionicons name={item.icon as any} size={28} color="#DC2626" />
        </View>
        <Text style={styles.categoryTitle}>{item.category}</Text>
        <Text style={styles.categoryCount}>({item.emergencies.length})</Text>
      </View>
      <View style={styles.emergenciesList}>
        {item.emergencies.map((emergency) => (
          <TouchableOpacity
            key={emergency.id}
            style={styles.emergencyItem}
            onPress={() => router.push(`/guide/${emergency.id}`)}
            activeOpacity={0.7}
          >
            <Text style={styles.emergencyTitle}>{emergency.title}</Text>
            {emergency.isLifeThreatening && (
              <View style={styles.warningDot} />
            )}
            <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Browse by Category</Text>
        <Text style={styles.subHeaderText}>
          Emergencies grouped by type
        </Text>
      </View>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.category}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  subHeaderText: {
    fontSize: 14,
    color: '#6B7280',
  },
  list: {
    padding: 16,
  },
  categoryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    flex: 1,
  },
  categoryCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  emergenciesList: {
    gap: 8,
  },
  emergencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 6,
    minHeight: 48,
  },
  emergencyTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000000',
    flex: 1,
  },
  warningDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DC2626',
    marginRight: 8,
  },
});
