import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { getData } from '../utils/storage';

export default function ParentDashboard({ user, navigation, onLogout }) {
  const [myChild, setMyChild] = useState(null);
  const [reports, setReports] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const allChildren = (await getData('children')) || [];
      const allReports = (await getData('reports')) || [];
      const allAttendance = (await getData('attendance')) || [];
      const child = allChildren.find(c => c.parentPhone === user.phone);
      setMyChild(child);
      if (child) {
        setReports(allReports.filter(r => r.childId === child.id));
        setAttendance(allAttendance.filter(a => a.childId === child.id));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>👨‍👩‍👧 پنل والدین</Text>
          <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>خروج</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.center}>
          <Text style={styles.loadingText}>⏳ در حال بارگذاری...</Text>
        </View>
      </View>
    );
  }

  if (!myChild) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>👨‍👩‍👧 پنل والدین</Text>
          <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>خروج</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.center}>
          <Text style={styles.emptyText}>😕 هنوز فرزندی به شما متصل نیست</Text>
          <Text style={styles.emptySub}>با مدیر مهد تماس بگیرید</Text>
          <Text style={styles.phoneText}>شماره شما: {user?.phone}</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👨‍👩‍👧 پنل والدین</Text>
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>خروج</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {myChild.image ? (
          <Image source={{ uri: myChild.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <Text style={styles.placeholderText}>👶</Text>
          </View>
        )}
        <Text style={styles.childName}>🧒 {myChild.name}</Text>
        <Text style={styles.childInfo}>سن: {myChild.age} سال</Text>
        <Text style={styles.childInfo}>والدین: {myChild.parentName}</Text>
        <Text style={styles.childInfo}>📞 {myChild.parentPhone}</Text>
      </View>

      <TouchableOpacity 
        style={styles.notifBtn} 
        onPress={() => navigation.navigate('Notifications', { user: user })}
      >
        <Text style={styles.notifText}>🔔 دیدن نوتیفیکیشن‌ها</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 گزارش‌های روزانه</Text>
        {reports.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTextSmall}>هیچ گزارشی ثبت نشده</Text>
          </View>
        ) : (
          reports.map((r, index) => (
            <View key={index} style={styles.reportCard}>
              <Text style={styles.reportDate}>📅 {r.date}</Text>
              <Text style={styles.reportText}>{r.note}</Text>
            </View>
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⏰ حضور و غیاب</Text>
        {attendance.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTextSmall}>هیچ ورود/خروجی ثبت نشده</Text>
          </View>
        ) : (
          attendance.map((a, index) => (
            <View key={index} style={styles.attendanceCard}>
              <Text style={styles.reportDate}>📅 {a.date}</Text>
              <Text style={styles.reportText}>✅ ورود: {a.checkIn || 'ثبت نشده'}</Text>
              <Text style={styles.reportText}>🚪 خروج: {a.checkOut || 'ثبت نشده'}</Text>
            </View>
          ))
        )}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f8ff' },
  header: { backgroundColor: '#FF9800', padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  logoutBtn: { backgroundColor: '#d32f2f', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { fontSize: 18, color: '#666' },
  emptyText: { fontSize: 22, fontWeight: 'bold', color: '#999' },
  emptySub: { fontSize: 16, color: '#bbb', marginTop: 10 },
  phoneText: { fontSize: 14, color: '#ccc', marginTop: 6 },
  card: { backgroundColor: '#fff', margin: 16, padding: 20, borderRadius: 16, elevation: 4, alignItems: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  placeholderAvatar: { backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 40 },
  childName: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  childInfo: { fontSize: 16, color: '#555', marginTop: 4 },
  notifBtn: { backgroundColor: '#2196F3', padding: 12, borderRadius: 12, marginHorizontal: 16, marginTop: 10, alignItems: 'center' },
  notifText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  section: { marginHorizontal: 16, marginVertical: 8 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  emptyCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, alignItems: 'center', elevation: 2 },
  emptyTextSmall: { fontSize: 14, color: '#999' },
  reportCard: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 8, elevation: 2, borderRightWidth: 4, borderRightColor: '#4CAF50' },
  attendanceCard: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 8, elevation: 2, borderRightWidth: 4, borderRightColor: '#FF9800' },
  reportDate: { fontSize: 14, color: '#888', fontWeight: 'bold' },
  reportText: { fontSize: 16, color: '#333', marginTop: 4 },
});