import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { getData, saveData } from '../utils/storage';

export default function Report({ route, navigation }) {
  const { child } = route.params;
  const [note, setNote] = useState('');
  const [reports, setReports] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const allReports = (await getData('reports')) || [];
    const childReports = allReports.filter(r => r.childId === child.id);
    setReports(childReports);
  };

  const saveReport = async () => {
    if (!note.trim()) {
      Alert.alert('خطا', 'لطفاً گزارش را بنویس');
      return;
    }
    const newReport = {
      id: Date.now().toString(),
      childId: child.id,
      date: new Date().toLocaleDateString('fa-IR'),
      note: note.trim(),
    };
    const allReports = (await getData('reports')) || [];
    allReports.push(newReport);
    await saveData('reports', allReports);
    setNote('');
    loadReports();
    Alert.alert('موفق', 'گزارش ثبت شد');
  };

  const deleteReport = async (id) => {
    Alert.alert('حذف', 'مطمئنی؟', [
      { text: 'لغو', style: 'cancel' },
      {
        text: 'حذف',
        style: 'destructive',
        onPress: async () => {
          const allReports = (await getData('reports')) || [];
          const filtered = allReports.filter(r => r.id !== id);
          await saveData('reports', filtered);
          loadReports();
          Alert.alert('حذف شد');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📝 گزارش روزانه</Text>
      <Text style={styles.childName}>برای: {child.name}</Text>

      <TextInput
        style={styles.input}
        placeholder="متن گزارش..."
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={4}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveReport}>
        <Text style={styles.saveText}>💾 ثبت گزارش</Text>
      </TouchableOpacity>

      <Text style={styles.listTitle}>📋 گزارش‌های قبلی</Text>
      {reports.length === 0 ? (
        <Text style={styles.empty}>هیچ گزارشی ثبت نشده</Text>
      ) : (
        reports.map((r) => (
          <View key={r.id} style={styles.reportItem}>
            <View style={styles.reportContent}>
              <Text style={styles.reportDate}>📅 {r.date}</Text>
              <Text style={styles.reportNote}>{r.note}</Text>
            </View>
            <View style={styles.reportActions}>
              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => navigation.navigate('EditReport', { report: r, childId: child.id })}
              >
                <Text style={styles.iconText}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteReport(r.id)}>
                <Text style={styles.iconText}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.pdfBtn} onPress={() => navigation.navigate('ReportPDF', { child })}>
        <Text style={styles.pdfText}>📄 دریافت گزارش PDF</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← بازگشت</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = {
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  childName: { fontSize: 18, color: '#555', marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 12, fontSize: 16, textAlignVertical: 'top', height: 100, backgroundColor: '#fff' },
  saveBtn: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 12, alignItems: 'center', marginVertical: 12 },
  saveText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  empty: { textAlign: 'center', color: '#999', fontSize: 14, marginVertical: 10 },
  reportItem: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  reportContent: { flex: 1 },
  reportDate: { fontSize: 12, color: '#888', fontWeight: 'bold' },
  reportNote: { fontSize: 15, color: '#333', marginTop: 4 },
  reportActions: { flexDirection: 'row', alignItems: 'center' },
  editBtn: { marginRight: 10 },
  iconText: { fontSize: 20, color: '#4CAF50' },
  pdfBtn: { backgroundColor: '#FF9800', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  pdfText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  backBtn: { marginTop: 15 },
  backText: { color: '#2196F3', fontSize: 16 },
};