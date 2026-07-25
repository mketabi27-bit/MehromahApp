import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { getData } from '../utils/storage';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';

export default function ReportPDF({ route }) {
  const { child } = route.params;
  const [reports, setReports] = useState([]);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const allReports = (await getData('reports')) || [];
    const childReports = allReports.filter(r => r.childId === child.id);
    setReports(childReports);
  };

  const generatePDF = async () => {
    setGenerating(true);
    try {
      // ساخت HTML برای PDF
      let html = `
        <html>
          <head>
            <style>
              body { font-family: 'IRANSans', sans-serif; padding: 20px; }
              h1 { color: #4CAF50; text-align: center; }
              .report { border-bottom: 1px solid #ddd; padding: 10px 0; }
              .date { color: #888; font-size: 14px; }
              .note { font-size: 16px; margin-top: 5px; }
            </style>
          </head>
          <body>
            <h1>📄 گزارش روزانه ${child.name}</h1>
      `;

      if (reports.length === 0) {
        html += `<p style="text-align:center;color:#999;">هیچ گزارشی ثبت نشده</p>`;
      } else {
        reports.forEach((r) => {
          html += `
            <div class="report">
              <div class="date">📅 ${r.date}</div>
              <div class="note">${r.note}</div>
            </div>
          `;
        });
      }

      html += `</body></html>`;

      // ساخت PDF
      const { uri } = await Print.printToFileAsync({ html });
      
      // اشتراک‌گذاری فایل
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri);
      } else {
        Alert.alert('✅ فایل ساخته شد', uri);
      }
    } catch (error) {
      Alert.alert('خطا', 'مشکل در ساخت گزارش');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📄 گزارش {child.name}</Text>
      
      <TouchableOpacity style={styles.generateBtn} onPress={generatePDF} disabled={generating}>
        <Text style={styles.btnText}>{generating ? '⏳ در حال ساخت...' : '📥 دریافت گزارش PDF'}</Text>
      </TouchableOpacity>

      {reports.length === 0 ? (
        <Text style={styles.empty}>هیچ گزارشی ثبت نشده</Text>
      ) : (
        reports.map((r, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.date}>📅 {r.date}</Text>
            <Text style={styles.note}>{r.note}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  generateBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 20 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  empty: { textAlign: 'center', color: '#999', fontSize: 16, marginTop: 30 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  date: { fontSize: 14, color: '#888', fontWeight: 'bold' },
  note: { fontSize: 16, color: '#333', marginTop: 5 },
});