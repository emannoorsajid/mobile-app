import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Good Morning!</Text>
          <Text style={styles.subtitle}>Here is your summary for today</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calories Consumed</Text>
          <Text style={styles.calorieText}>1,450 / 2,200 kcal</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '65%' }]} />
          </View>
        </View>

        <View style={styles.macrosContainer}>
          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>Protein</Text>
            <Text style={styles.macroValue}>85g</Text>
          </View>
          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>Carbs</Text>
            <Text style={styles.macroValue}>150g</Text>
          </View>
          <View style={styles.macroCard}>
            <Text style={styles.macroTitle}>Fats</Text>
            <Text style={styles.macroValue}>45g</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Meals</Text>
        <TouchableOpacity style={styles.mealItem}>
          <Text style={styles.mealName}>Grilled Chicken Salad</Text>
          <Text style={styles.mealCals}>350 kcal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.mealItem}>
          <Text style={styles.mealName}>Avocado Toast</Text>
          <Text style={styles.mealCals}>420 kcal</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  scroll: { padding: 20 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  subtitle: { fontSize: 16, color: '#6b7280', marginTop: 4 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, marginBottom: 20 },
  cardTitle: { fontSize: 16, color: '#4b5563', marginBottom: 8 },
  calorieText: { fontSize: 32, fontWeight: 'bold', color: '#10b981', marginBottom: 12 },
  progressBarBg: { height: 8, backgroundColor: '#e5e7eb', borderRadius: 4 },
  progressBarFill: { height: 8, backgroundColor: '#10b981', borderRadius: 4 },
  macrosContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  macroCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, width: '30%', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
  macroTitle: { fontSize: 14, color: '#6b7280', marginBottom: 4 },
  macroValue: { fontSize: 18, fontWeight: 'bold', color: '#1f2937' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 12 },
  mealItem: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 10 },
  mealName: { fontSize: 16, color: '#374151' },
  mealCals: { fontSize: 16, fontWeight: 'bold', color: '#10b981' },
});
