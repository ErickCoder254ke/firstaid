import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import emergenciesData from '../../data/emergencies.json';

type Emergency = {
  id: string;
  title: string;
  category: string;
  isLifeThreatening: boolean;
  icon: string;
  steps: string[];
  dos: string[];
  donts: string[];
  hasDiagram?: boolean;
};

export default function GuideScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  const emergency = useMemo(() => {
    return (emergenciesData as Emergency[]).find((item) => item.id === id);
  }, [id]);

  if (!emergency) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#DC2626" />
          <Text style={styles.errorText}>Emergency guide not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: emergency.title,
        }}
      />
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Warning Banner for Life-Threatening */}
          {emergency.isLifeThreatening && (
            <View style={styles.warningBanner}>
              <Ionicons name="warning" size={24} color="#ffffff" />
              <View style={styles.warningTextContainer}>
                <Text style={styles.warningTitle}>LIFE-THREATENING EMERGENCY</Text>
                <Text style={styles.warningSubtitle}>Call emergency services immediately</Text>
              </View>
            </View>
          )}

          {/* Steps Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list" size={24} color="#000000" />
              <Text style={styles.sectionTitle}>Step-by-Step Instructions</Text>
            </View>
            {emergency.steps.map((step, index) => (
              <View key={index} style={styles.stepContainer}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          {/* CPR/Choking Diagram Note */}
          {emergency.hasDiagram && (
            <View style={styles.diagramNote}>
              <Ionicons name="information-circle" size={20} color="#2563EB" />
              <Text style={styles.diagramNoteText}>
                For visual guidance on this procedure, refer to official {emergency.title.toLowerCase()} diagrams from Red Cross or St. John Ambulance
              </Text>
            </View>
          )}

          {/* DO Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="checkmark-circle" size={24} color="#059669" />
              <Text style={[styles.sectionTitle, { color: '#059669' }]}>DO</Text>
            </View>
            {emergency.dos.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <Ionicons name="checkmark" size={20} color="#059669" style={styles.listIcon} />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* DON'T Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="close-circle" size={24} color="#DC2626" />
              <Text style={[styles.sectionTitle, { color: '#DC2626' }]}>DO NOT</Text>
            </View>
            {emergency.donts.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <Ionicons name="close" size={20} color="#DC2626" style={styles.listIcon} />
                <Text style={styles.listText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* Footer Disclaimer */}
          <View style={styles.disclaimer}>
            <Ionicons name="information-circle" size={20} color="#6B7280" />
            <Text style={styles.disclaimerText}>
              This guide provides general first aid information. Always seek professional medical help in emergencies. Content based on international first aid guidelines.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  warningBanner: {
    backgroundColor: '#DC2626',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  warningTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
  },
  warningSubtitle: {
    fontSize: 14,
    color: '#ffffff',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#F3F4F6',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 8,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    flexShrink: 0,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  stepText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
    flex: 1,
    paddingTop: 4,
  },
  diagramNote: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  diagramNoteText: {
    fontSize: 13,
    color: '#1E40AF',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  listIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  listText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#000000',
    flex: 1,
  },
  disclaimer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  disclaimerText: {
    fontSize: 13,
    color: '#4B5563',
    marginLeft: 8,
    flex: 1,
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginTop: 16,
  },
});
