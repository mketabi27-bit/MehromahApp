import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { getData, saveData } from '../utils/storage';

export default function Notifications({ route, navigation }) {
  // دریافت user از route.params یا navigation
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // دریافت user از پارامترها
    const params = route.params || {};
    if (params.user) {
      setUser(params.user);
      loadNotifications(params.user);
    } else {
      // اگر user نیامد، از navigation.state استفاده کن
      try {
        const state = navigation.getState();
        const routes = state.routes;
        const currentRoute = routes[state.index];
        if (currentRoute && currentRoute.params && currentRoute.params.user) {
          setUser(currentRoute.params.user);
          loadNotifications(currentRoute.params.user);
        }
      } catch (error) {
        console.log('Error getting user:', error);
      }
    }
  }, []);

  const loadNotifications = async (currentUser) => {
    try {
      const all = (await getData('notifications')) || [];
      if (currentUser && currentUser.role === 'parent') {
        setNotifications(all.filter(n => n.userId === currentUser.id));
      } else {
        setNotifications(all);
      }
    } catch (error) {
      console.log('Error loading notifications:', error);
    }
  };

  const sendNotification = async () => {
    if (!user) {
      Alert.alert('خطا', 'اطلاعات کاربر یافت نشد');
      return;
    }

    if (!message.trim()) {
      Alert.alert('خطا', 'لطفاً متن پیام را وارد کنید');
      return;
    }

    try {
      const allUsers = (await getData('users')) || [];
      const parents = allUsers.filter(u => u.role === 'parent');

      if (parents.length === 0) {
        Alert.alert('خطا', 'هیچ والدینی ثبت نشده');
        return;
      }

      const newNotifs = parents.map(p => ({
        id: Date.now() + Math.random() * 1000,
        userId: p.id,
        message: message.trim(),
        date: new Date().toLocaleDateString('fa-IR'),
        time: new Date().toLocaleTimeString('fa-IR'),
        read: false,
        from: user.name || 'مربی',
      }));

      const existing = (await getData('notifications')) || [];
      await saveData('notifications', [...existing, ...newNotifs]);

      setMessage('');
      Alert.alert('موفق', `به ${parents.length} والدین ارسال شد`);
      loadNotifications(user);
    } catch (error) {
      Alert.alert('خطا', 'مشکل در ارسال نوتیفیکیشن');
    }
  };

  // اگر user وجود نداشت، پیام خطا نشون بده
  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>خطا در بارگذاری اطلاعات کاربر</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← بازگشت</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔔 نوتیفیکیشن‌ها</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← بازگشت</Text>
        </TouchableOpacity>
      </View>

      {(user.role === 'teacher' || user.role === 'admin') && (
        <View style={styles.sendBox}>
          <Text style={styles.sendTitle}>📨 ارسال به والدین</Text>
          <TextInput
            style={styles.messageInput}
            placeholder="متن پیام..."
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={3}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendNotification}>
            <Text style={styles.sendBtnText}>📤 ارسال به همه والدین</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.listTitle}>
        {user.role === 'parent' ? '📋 نوتیفیکیشن‌های شما' : '📋 لیست ارسال‌ها'}
      </Text>

      {notifications.length === 0 ? (
        <Text style={styles.empty}>هیچ نوتیفیکیشنی وجود ندارد</Text>
      ) : (
        notifications.map((n) => (
          <View key={n.id} style={[styles.card, n.read && styles.readCard]}>
            <View style={styles.cardHeader}>
              <Text style={styles.from}>👤 {n.from || 'سیستم'}</Text>
              <Text style={styles.date}>{n.date} - {n.time}</Text>
            </View>
            <Text style={styles.message}>{n.message}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = {
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  backText: { color: '#2196F3', fontSize: 16, fontWeight: 'bold' },
  sendBox: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 20 },
  sendTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  messageInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, fontSize: 16, textAlignVertical: 'top', height: 80, backgroundColor: '#f9f9f9' },
  sendBtn: { backgroundColor: '#FF9800', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  sendBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  listTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  empty: { textAlign: 'center', color: '#999', fontSize: 16, marginTop: 30 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 10, borderRightWidth: 4, borderRightColor: '#2196F3' },
  readCard: { opacity: 0.6, borderRightColor: '#ccc' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  from: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  date: { fontSize: 12, color: '#999' },
  message: { fontSize: 16, color: '#333', marginTop: 6 },
  errorText: { fontSize: 18, color: '#f44336', textAlign: 'center', marginTop: 50 },
};