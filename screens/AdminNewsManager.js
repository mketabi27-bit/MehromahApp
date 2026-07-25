import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { getData, saveData } from '../utils/storage';
import * as ImagePicker from 'expo-image-picker';

export default function AdminNewsManager({ navigation }) {
  const [news, setNews] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    const data = (await getData('news')) || [];
    setNews(data);
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('خطا', 'به گالری دسترسی نداریم');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveNews = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('خطا', 'عنوان و متن خبر را وارد کنید');
      return;
    }

    const allNews = (await getData('news')) || [];

    if (editingId) {
      // ویرایش خبر
      const updated = allNews.map((item) =>
        item.id === editingId
          ? { ...item, title: title.trim(), content: content.trim(), image: image || item.image }
          : item
      );
      await saveData('news', updated);
      Alert.alert('موفق', 'خبر ویرایش شد');
    } else {
      // خبر جدید
      const newNews = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        image: image || null,
        date: new Date().toISOString(),
      };
      await saveData('news', [...allNews, newNews]);
      Alert.alert('موفق', 'خبر اضافه شد');
    }

    setTitle('');
    setContent('');
    setImage(null);
    setEditingId(null);
    loadNews();
  };

  const deleteNews = (id) => {
    Alert.alert('حذف', 'مطمئنی؟', [
      { text: 'لغو', style: 'cancel' },
      {
        text: 'حذف',
        style: 'destructive',
        onPress: async () => {
          const allNews = (await getData('news')) || [];
          const filtered = allNews.filter((item) => item.id !== id);
          await saveData('news', filtered);
          loadNews();
          Alert.alert('حذف شد');
        },
      },
    ]);
  };

  const editNews = (item) => {
    setTitle(item.title);
    setContent(item.content);
    setImage(item.image || null);
    setEditingId(item.id);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📢 مدیریت اخبار</Text>

      <View style={styles.form}>
        <Text style={styles.formTitle}>
          {editingId ? '✏️ ویرایش خبر' : '➕ خبر جدید'}
        </Text>

        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          {image ? (
            <Image source={{ uri: image }} style={styles.pickedImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderText}>📷 انتخاب تصویر</Text>
            </View>
          )}
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="عنوان خبر..."
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="متن خبر..."
          value={content}
          onChangeText={setContent}
          multiline
          numberOfLines={5}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={saveNews}>
          <Text style={styles.btnText}>
            {editingId ? '💾 ذخیره تغییرات' : '📤 انتشار خبر'}
          </Text>
        </TouchableOpacity>

        {editingId && (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => {
              setTitle('');
              setContent('');
              setImage(null);
              setEditingId(null);
            }}
          >
            <Text style={styles.cancelText}>❌ انصراف</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.listTitle}>📋 اخبار منتشرشده</Text>
      {news.length === 0 ? (
        <Text style={styles.empty}>هیچ خبری منتشر نشده</Text>
      ) : (
        news.map((item) => (
          <View key={item.id} style={styles.newsCard}>
            <View style={styles.newsHeader}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsDate}>
                {new Date(item.date).toLocaleDateString('fa-IR')}
              </Text>
            </View>
            <Text style={styles.newsContent}>{item.content}</Text>
            {item.image && (
              <Image source={{ uri: item.image }} style={styles.newsImage} />
            )}
            <View style={styles.actions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => editNews(item)}>
                <Text style={styles.actionText}>✏️ ویرایش</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteNews(item.id)}>
                <Text style={styles.actionText}>🗑️ حذف</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  form: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16 },
  formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  imagePicker: { alignItems: 'center', marginBottom: 12 },
  pickedImage: { width: '100%', height: 150, borderRadius: 8 },
  imagePlaceholder: { width: '100%', height: 150, borderRadius: 8, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  imagePlaceholderText: { fontSize: 16, color: '#666' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10, fontSize: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  saveBtn: { backgroundColor: '#4CAF50', padding: 14, borderRadius: 8, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#f44336', padding: 10, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  cancelText: { color: '#fff', fontWeight: 'bold' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  listTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  empty: { textAlign: 'center', color: '#999', fontSize: 16, marginVertical: 20 },
  newsCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  newsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  newsTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', flex: 1 },
  newsDate: { fontSize: 12, color: '#999' },
  newsContent: { fontSize: 15, color: '#555', lineHeight: 22 },
  newsImage: { width: '100%', height: 150, borderRadius: 8, marginTop: 8 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
  editBtn: { backgroundColor: '#4CAF50', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, marginRight: 8 },
  deleteBtn: { backgroundColor: '#f44336', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  actionText: { color: '#fff', fontWeight: 'bold' },
});