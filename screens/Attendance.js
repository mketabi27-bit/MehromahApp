import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function Attendance({ route, navigation }) {
  const { child } = route.params;
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const handleCheckIn = async () => {
    const now = new Date().toLocaleTimeString('fa-IR');
    const attendance = {
      childId: child.id,
      date: new Date().toISOString().split('T')[0],
      checkIn: now,
      checkOut: null,
    };
    const all = (await getData('attendance')) || [];
    all.push(attendance);
    await saveData('attendance', all);
    setIsCheckedIn(true);
    Alert.alert('✅ ورود ثبت شد', `ساعت: ${now}`);
  };

  const handleCheckOut = async () => {
    const now = new Date().toLocaleTimeString('fa-IR');
    const all = (await getData('attendance')) || [];
    const today = new Date().toISOString().split('T')[0];
    const index = all.findIndex(a => a.childId === child.id && a.date === today && !a.checkOut);
    if (index !== -1) {
      all[index].checkOut = now;
      await saveData('attendance', all);
      setIsCheckedIn(false);
      Alert.alert('✅ خروج ثبت شد', `ساعت: ${now}`);
    } else {
      Alert.alert('⚠️ خطا', 'ورودی برای امروز پیدا نشد');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👶 {child.name}</Text>
      <Text style={styles.subtitle}>ثبت حضور و غیاب</Text>

      <TouchableOpacity
        style={[styles.button, isCheckedIn ? styles.outButton : styles.inButton]}
        onPress={isCheckedIn ? handleCheckOut : handleCheckIn}
      >
        <Text style={styles.buttonText}>
          {isCheckedIn ? '🚪 ثبت خروج' : '✅ ثبت ورود'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← بازگشت</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#f0f8ff', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 36, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#555', marginBottom: 30 },
  button: { padding: 20, borderRadius: 30, width: '80%', alignItems: 'center', elevation: 5 },
  inButton: { backgroundColor: '#4CAF50' },
  outButton: { backgroundColor: '#f44336' },
  buttonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  backBtn: { marginTop: 30 },
  backText: { color: '#2196F3', fontSize: 16 },
});