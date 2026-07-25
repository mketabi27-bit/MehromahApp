import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { getData } from '../utils/storage';

export default function Statistics() {
  const [stats, setStats] = useState({
    children: 0,
    reports: 0,
    attendance: 0,
    teachers: 0,
    parents: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const children = (await getData('children')) || [];
    const reports = (await getData('reports')) || [];
    const attendance = (await getData('attendance')) || [];
    const users = (await getData('users')) || [];

    setStats({
      children: children.length,
      reports: reports.length,
      attendance: attendance.length,
      teachers: users.filter(u => u.role === 'teacher').length,
      parents: users.filter(u => u.role === 'parent').length,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📊 آمار مهدکودک</Text>
      
      <View style={styles.card}>
        <Text style={styles.number}>{stats.children}</Text>
        <Text style={styles.label}>👶 تعداد کودکان</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{stats.reports}</Text>
        <Text style={styles.label}>📝 تعداد گزارش‌ها</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{stats.attendance}</Text>
        <Text style={styles.label}>⏰ ثبت‌های حضور</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{stats.teachers}</Text>
        <Text style={styles.label}>🧑‍🏫 تعداد مربیان</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>{stats.parents}</Text>
        <Text style={styles.label}>👨‍👩‍👧 تعداد والدین</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, elevation: 3, alignItems: 'center' },
  number: { fontSize: 36, fontWeight: 'bold', color: '#4CAF50' },
  label: { fontSize: 18, color: '#555', marginTop: 5 },
});