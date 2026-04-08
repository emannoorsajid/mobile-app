import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar} />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.goal}>Goal: Weight Loss</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Daily Calorie Target</Text>
        <TextInput style={styles.input} value="2200" keyboardType="numeric" />

        <Text style={styles.label}>Height (cm)</Text>
        <TextInput style={styles.input} value="180" keyboardType="numeric" />

        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput style={styles.input} value="82" keyboardType="numeric" />

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveText}>Save Options</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 20 },
  avatarContainer: { alignItems: 'center', marginVertical: 30 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#10b981', marginBottom: 16 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#111827' },
  goal: { fontSize: 16, color: '#6b7280', marginTop: 4 },
  form: { backgroundColor: '#fff', padding: 20, borderRadius: 16, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 2 },
  label: { fontSize: 14, color: '#374151', marginBottom: 8, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 16 },
  saveButton: { backgroundColor: '#10b981', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  saveText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
