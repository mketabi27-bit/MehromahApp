import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput } from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function Settings() {
  const [binId, setBinId] = useState('');
  const [apiKey, setApiKey] = useState('');

  const backupToCloud = async () => {
    if (!binId || !apiKey) {
      Alert.alert('خطا', 'لطفاً اطلاعات JSONBin را وارد کنید');
      return;
    }

    try {
      // استفاده از fetch به جای axios
      const children = (await getData('children')) || [];
      const reports = (await getData('reports')) || [];
      const attendance = (await getData('attendance')) || [];
      const users = (await getData('users')) || [];

      const data = { children, reports, attendance, users };
      
      const response = await fetch(`https://api.jsonbin.io/v3/b/${binId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': apiKey
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        Alert.alert('✅ پشتیبان گرفته شد');
      } else {
        Alert.alert('خطا', 'مشکل در ارتباط با سرور');
      }
    } catch (error) {
      Alert.alert('خطا', 'مشکل در ارتباط با سرور');
    }
  };

  const restoreFromCloud = async () => {
    if (!binId || !apiKey) {
      Alert.alert('خطا', 'لطفاً اطلاعات JSONBin را وارد کنید');
      return;
    }

    try {
      const response = await fetch(`https://api.jsonbin.io/v3/b/${binId}`, {
        headers: { 'X-Master-Key': apiKey }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.record.children) await saveData('children', data.record.children);
        if (data.record.reports) await saveData('reports', data.record.reports);
        if (data.record.attendance) await saveData('attendance', data.record.attendance);
        if (data.record.users) await saveData('users', data.record.users);
        Alert.alert('✅ اطلاعات بازیابی شد');
      } else {
        Alert.alert('خطا', 'مشکل در بازیابی اطلاعات');
      }
    } catch (error) {
      Alert.alert('خطا', 'مشکل در بازیابی اطلاعات');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>☁️ تنظیمات ابری</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Bin ID"
        value={binId}
        onChangeText={setBinId}
      />
      <TextInput
        style={styles.input}
        placeholder="API Key"
        value={apiKey}
        onChangeText={setApiKey}
        secureTextEntry
      />

      <TouchableOpacity style={styles.backupBtn} onPress={backupToCloud}>
        <Text style={styles.btnText}>☁️ پشتیبان‌گیری به ابر</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.restoreBtn} onPress={restoreFromCloud}>
        <Text style={styles.btnText}>📥 بازیابی از ابر</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333', textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  backupBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  restoreBtn: { backgroundColor: '#2196F3', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});