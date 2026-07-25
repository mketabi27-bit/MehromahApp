import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function EditReport({ route, navigation }) {
  const { report, childId } = route.params;
  const [note, setNote] = useState(report.note);

  const saveChanges = async () => {
    if (!note.trim()) {
      Alert.alert('خطا', 'متن گزارش را وارد کنید');
      return;
    }

    const allReports = (await getData('reports')) || [];
    const updated = allReports.map(r =>
      r.id === report.id ? { ...r, note } : r
    );
    await saveData('reports', updated);
    Alert.alert('✅ گزارش ویرایش شد');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✏️ ویرایش گزارش</Text>
      <TextInput
        style={styles.input}
        placeholder="متن گزارش..."
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={6}
      />
      <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
        <Text style={styles.btnText}>💾 ذخیره تغییرات</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd', textAlignVertical: 'top', height: 150 },
  saveBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});