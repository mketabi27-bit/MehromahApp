import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { getData, saveData } from '../utils/storage';

export default function RegistrationsList({ navigation }) {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = async () => {
    setLoading(true);
    try {
      const data = (await getData('registrations')) || [];
      const sorted = data.sort((a, b) => new Date(b.id) - new Date(a.id));
      setRegistrations(sorted);
    } catch (error) {
      Alert.alert('خطا', 'مشکل در بارگذاری');
    } finally {
      setLoading(false);
    }
  };

  const deleteRegistration = (id) => {
    Alert.alert('حذف ثبت‌نام', 'آیا مطمئنی؟', [
      { text: 'لغو', style: 'cancel' },
      {
        text: 'حذف',
        style: 'destructive',
        onPress: async () => {
          const filtered = registrations.filter((item) => item.id !== id);
          await saveData('registrations', filtered);
          setRegistrations(filtered);
          Alert.alert('حذف شد');
        },
      },
    ]);
  };

  // تابع تغییر وضعیت
  const updateStatus = async (id, newStatus) => {
    const updated = registrations.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );
    await saveData('registrations', updated);
    setRegistrations(updated);
    Alert.alert('✅ وضعیت به‌روز شد');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'failed': return '#f44336';
      default: return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'paid': return 'پرداخت شده';
      case 'pending': return 'در انتظار پرداخت';
      case 'failed': return 'ناموفق';
      default: return 'نامشخص';
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.childName}>
          {item.firstName} {item.lastName}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.detail}>📅 تاریخ تولد: {item.birthDate}</Text>
        <Text style={styles.detail}>👨 پدر: {item.fatherName}</Text>
        <Text style={styles.detail}>👩 مادر: {item.motherName}</Text>
        <Text style={styles.detail}>📞 تلفن: {item.phone}</Text>
        <Text style={styles.detail}>📍 آدرس: {item.address}</Text>
        <Text style={styles.detail}>📋 کد ملی: {item.nationalCode}</Text>
        <Text style={styles.detail}>💰 مبلغ: {item.totalAmount} ریال</Text>
        <Text style={styles.date}>
          📅 ثبت‌نام: {item.registrationDate} - {item.registrationTime}
        </Text>
      </View>
      <View style={styles.actionRow}>
        {item.status !== 'paid' && (
          <TouchableOpacity
            style={[styles.actionBtn, styles.payBtn]}
            onPress={() => updateStatus(item.id, 'paid')}
          >
            <Text style={styles.actionText}>✅ تایید پرداخت</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={() => deleteRegistration(item.id)}
        >
          <Text style={styles.actionText}>🗑️ حذف</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 لیست ثبت‌نام‌ها</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← بازگشت</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <Text style={styles.loading}>⏳ در حال بارگذاری...</Text>
      ) : registrations.length=== 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>📭 هیچ ثبت‌نامی انجام نشده</Text>
        </View>
      ) : (
        <FlatList
          data={registrations}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  backText: { color: '#2196F3', fontSize: 16, fontWeight: 'bold' },
  loading: { textAlign: 'center', marginTop: 50, fontSize: 18, color: '#666' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 22, color: '#999' },
  list: { paddingBottom: 20 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  childName: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  cardBody: { marginTop: 4 },
  detail: { fontSize: 15, color: '#555', marginVertical: 2 },
  date: { fontSize: 13, color: '#999', marginTop: 6 },
  actionRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10 },
  actionBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, marginLeft: 8 },
  payBtn: { backgroundColor: '#4CAF50' },
  deleteBtn: { backgroundColor: '#f44336' },
  actionText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});