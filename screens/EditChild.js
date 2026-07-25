import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function EditChild({ route, navigation }) {
  const { child } = route.params;
  const [name, setName] = useState(child.name);
  const [age, setAge] = useState(child.age);
  const [parentName, setParentName] = useState(child.parentName);
  const [parentPhone, setParentPhone] = useState(child.parentPhone);

  const saveChanges = async () => {
    if (!name || !age || !parentName || !parentPhone) {
      Alert.alert('خطا', 'همه فیلدها را پر کنید');
      return;
    }

    const allChildren = (await getData('children')) || [];
    const updated = allChildren.map(c => 
      c.id === child.id ? { ...c, name, age, parentName, parentPhone } : c
    );
    await saveData('children', updated);
    Alert.alert('✅ موفق', 'اطلاعات کودک به‌روز شد');
    navigation.goBack();
  };

  const deleteChild = async () => {
    Alert.alert('حذف کودک', 'آیا مطمئنی؟', [
      { text: 'لغو', style: 'cancel' },
      {
        text: 'حذف',
        style: 'destructive',
        onPress: async () => {
          const allChildren = (await getData('children')) || [];
          const filtered = allChildren.filter(c => c.id !== child.id);
          await saveData('children', filtered);
          Alert.alert('✅ حذف شد');
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✏️ ویرایش کودک</Text>
      <TextInput style={styles.input} placeholder="نام کودک" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="سن" value={age} onChangeText={setAge} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="نام والدین" value={parentName} onChangeText={setParentName} />
      <TextInput style={styles.input} placeholder="شماره والدین" value={parentPhone} onChangeText={setParentPhone} keyboardType="phone-pad" />
      
      <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
        <Text style={styles.btnText}>💾 ذخیره تغییرات</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.deleteBtn} onPress={deleteChild}>
        <Text style={styles.btnText}>🗑️ حذف کودک</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#ddd' },
  saveBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  deleteBtn: { backgroundColor: '#f44336', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});