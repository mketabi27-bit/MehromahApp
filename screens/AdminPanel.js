import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  TextInput,
  Image,
} from 'react-native';
import { getData, saveData } from '../utils/storage';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdminPanel({ user, onLogout, navigation }) {
  const [children, setChildren] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadChildren();
    requestPermission();
  }, []);

  const requestPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('خطا', 'برای انتخاب عکس به دسترسی گالری نیاز داریم');
    }
  };

  const loadChildren = async () => {
    try {
      const data = (await getData('children')) || [];
      setChildren(data);
    } catch (error) {
      Alert.alert('خطا', 'مشکل در بارگذاری لیست');
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('خطا', 'مشکل در انتخاب عکس');
    }
  };

  const addChild = async () => {
    if (!name.trim() || !age.trim() || !parentName.trim() || !parentPhone.trim()) {
      Alert.alert('خطا', 'همه فیلدها را پر کنید');
      return;
    }

    const newChild = {
      id: Date.now().toString(),
      name: name.trim(),
      age: age.trim(),
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      image: image || null,
    };

    try {
      const current = (await getData('children')) || [];
      const updated = [...current, newChild];
      await saveData('children', updated);
      setChildren(updated);
      setName('');
      setAge('');
      setParentName('');
      setParentPhone('');
      setImage(null);
      Alert.alert('موفق', 'کودک اضافه شد');
    } catch (error) {
      Alert.alert('خطا', 'مشکل در ذخیره‌سازی');
    }
  };

  const deleteChild = async (id) => {
    Alert.alert('حذف', 'مطمئنی؟', [
      { text: 'لغو', style: 'cancel' },
      {
        text: 'حذف',
        style: 'destructive',
        onPress: async () => {
          try {
            const filtered = children.filter((c) => c.id !== id);
            await saveData('children', filtered);
            setChildren(filtered);
            Alert.alert('حذف شد');
          } catch (error) {
            Alert.alert('خطا', 'مشکل در حذف');
          }
        },
      },
    ]);
  };

  const clearAllData = async () => {
    Alert.alert(
      '🧹 پاک کردن اطلاعات',
      'آیا از پاک کردن همه اطلاعات تستی (کودکان، گزارش‌ها، حضور و غیاب و...) مطمئن هستید؟',
      [
        { text: 'لغو', style: 'cancel' },
        {
          text: 'پاک کردن همه',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              setChildren([]);
              Alert.alert('✅ موفق', 'همه اطلاعات تستی با موفقیت پاک شد');
            } catch (error) {
              Alert.alert('خطا', 'مشکل در پاک کردن اطلاعات');
            }
          },
        },
      ]
    );
  };

  const renderChild = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <Text style={styles.placeholderText}>👶</Text>
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.detail}>سن: {item.age}</Text>
          <Text style={styles.detail}>والدین: {item.parentName}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.editBtn} onPress={() => navigation.navigate('EditChild', { child: item })}>
          <Text style={styles.btnText}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteChild(item.id)}>
          <Text style={styles.btnText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👑 مدیریت</Text>
        <View style={styles.headerButtons}>
          {/* دکمه مدیریت اخبار */}
          <TouchableOpacity
            style={styles.newsManagerBtn}
            onPress={() => navigation.navigate('AdminNewsManager')}
          >
            <Text style={styles.newsManagerText}>📢</Text>
          </TouchableOpacity>
          {/* دکمه لیست ثبت‌نام‌ها */}
          <TouchableOpacity
            style={styles.registrationsBtn}
            onPress={() => navigation.navigate('RegistrationsList')}
          >
            <Text style={styles.registrationsText}>📋</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>خروج</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.formTitle}>➕ کودک جدید</Text>
        
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.pickedImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderText}>📷 انتخاب عکس</Text>
            </View>
          )}
        </TouchableOpacity>

        <TextInput style={styles.input} placeholder="نام" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="سن" value={age} onChangeText={setAge} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="نام والدین" value={parentName} onChangeText={setParentName} />
        <TextInput style={styles.input} placeholder="شماره والدین" value={parentPhone} onChangeText={setParentPhone} keyboardType="phone-pad" />
        
        <TouchableOpacity style={styles.addBtn} onPress={addChild}>
          <Text style={styles.addBtnText}>افزودن</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.listTitle}>📋 کودکان ({children.length})</Text>
      <FlatList
        data={children}
        keyExtractor={(item) => item.id}
        renderItem={renderChild}
      />

      <TouchableOpacity style={styles.clearDataBtn} onPress={clearAllData}>
        <Text style={styles.clearDataText}>🧹 پاک کردن اطلاعات تستی</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold' },
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  newsManagerBtn: { backgroundColor: '#FF9800', padding: 8, borderRadius: 8, marginRight: 10 },
  newsManagerText: { fontSize: 20 },
  registrationsBtn: { backgroundColor: '#9C27B0', padding: 8, borderRadius: 8, marginRight: 10 },
  registrationsText: { fontSize: 20 },
  logoutBtn: { backgroundColor: '#d32f2f', padding: 8, borderRadius: 8, paddingHorizontal: 16 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  form: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16 },
  formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 8, fontSize: 16 },
  addBtn: { backgroundColor: '#4CAF50', padding: 12, borderRadius: 8, alignItems: 'center' },
  addBtnText: { color: '#fff', fontWeight: 'bold' },
  listTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  placeholderAvatar: { backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 24 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  detail: { fontSize: 14, color: '#666' },
  actions: { flexDirection: 'row' },
  editBtn: { backgroundColor: '#4CAF50', padding: 6, borderRadius: 6, marginRight: 6 },
  deleteBtn: { backgroundColor: '#f44336', padding: 6, borderRadius: 6 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  imagePicker: { alignItems: 'center', marginBottom: 12 },
  pickedImage: { width: 100, height: 100, borderRadius: 50 },
  imagePlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  imagePlaceholderText: { fontSize: 14, color: '#666' },
  clearDataBtn: {
    backgroundColor: '#f44336',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 30,
  },
  clearDataText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});