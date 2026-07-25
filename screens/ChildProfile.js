import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { getData, saveData } from '../utils/storage';
import * as ImagePicker from 'expo-image-picker';

export default function ChildProfile({ route, navigation }) {
  const { child } = route.params;
  const [image, setImage] = useState(child.image || null);
  const [childData, setChildData] = useState(child);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('خطا', 'اجازه دسترسی به گالری داده نشد');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri);
      
      const allChildren = (await getData('children')) || [];
      const updated = allChildren.map(c =>
        c.id === child.id ? { ...c, image: uri } : c
      );
      await saveData('children', updated);
      setChildData({ ...childData, image: uri });
      Alert.alert('✅ عکس به‌روز شد');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👶 پروفایل کودک</Text>
      
      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <Text style={styles.placeholderText}>📷</Text>
          </View>
        )}
        <Text style={styles.changePhoto}>تغییر عکس</Text>
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.label}>نام:</Text>
        <Text style={styles.value}>{childData.name}</Text>
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>سن:</Text>
        <Text style={styles.value}>{childData.age} سال</Text>
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>والدین:</Text>
        <Text style={styles.value}>{childData.parentName}</Text>
      </View>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>شماره والدین:</Text>
        <Text style={styles.value}>{childData.parentPhone}</Text>
      </View>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← بازگشت</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  imageContainer: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 150, height: 150, borderRadius: 75, borderWidth: 3, borderColor: '#4CAF50' },
  placeholderAvatar: { backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 40, color: '#666' },
  changePhoto: { color: '#2196F3', marginTop: 10, fontSize: 16 },
  infoBox: { flexDirection: 'row', width: '100%', padding: 12, backgroundColor: '#fff', borderRadius: 10, marginTop: 10, elevation: 2 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#555', width: '30%' },
  value: { fontSize: 16, color: '#333', width: '70%' },
  backBtn: { marginTop: 20 },
  backText: { color: '#2196F3', fontSize: 16 },
});