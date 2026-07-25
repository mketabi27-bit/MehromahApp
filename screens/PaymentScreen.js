import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function PaymentScreen({ route, navigation }) {
  const { form } = route.params || {};
  const [loading, setLoading] = useState(false);

  const costs = [
    { title: '📚 شهریه سالانه', amount: '۱۲,۰۰۰,۰۰۰' },
    { title: '📖 کتاب و لوازم تحریر', amount: '۱,۵۰۰,۰۰۰' },
    { title: '🍱 تغذیه (ماهانه)', amount: '۸۰۰,۰۰۰' },
    { title: '🏕️ اردو و فعالیت‌ها', amount: '۶۰۰,۰۰۰' },
    { title: '🎨 کلاس‌های فوق‌برنامه', amount: '۲,۰۰۰,۰۰۰' },
  ];

  const total = costs.reduce((sum, item) => sum + parseInt(item.amount.replace(/,/g, '')), 0);
  const totalFormatted = total.toLocaleString('fa-IR');

  // ========== استانداردسازی اطلاعات ثبت‌نام ==========
  const buildRegistrationData = () => {
    return {
      id: Date.now().toString(),
      firstName: form?.firstName || '',
      lastName: form?.lastName || '',
      birthDate: form?.birthDate || '',
      fatherName: form?.fatherName || '',
      motherName: form?.motherName || '',
      nationalCode: form?.nationalCode || '',
      address: form?.address || '',
      phone: form?.phone || '',
      registrationDate: new Date().toLocaleDateString('fa-IR'),
      registrationTime: new Date().toLocaleTimeString('fa-IR'),
      totalAmount: totalFormatted,
      status: 'pending', // pending | paid | failed
    };
  };
  // ===================================================

  // ========== تابع ارسال به سرور (فعلاً خالی) ==========
  const sendToServer = async (data) => {
    try {
      // بعداً با fetch یا axios به سرور می‌فرستی
      console.log('📤 ارسال به سرور:', data);
      
      // شبیه‌سازی ارسال موفق
      return { success: true };
      
      // ===== کد واقعی برای بعد =====
      // const response = await fetch('https://your-server.com/api/register', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // });
      // return await response.json();
      // ==============================
    } catch (error) {
      console.log('خطا در ارسال به سرور:', error);
      return { success: false, error: error.message };
    }
  };
  // ===================================================

  // ========== ذخیره‌سازی در گوشی (فعلاً) ==========
  const saveRegistration = async () => {
    try {
      const registrationData = buildRegistrationData();
      const existing = (await getData('registrations')) || [];
      existing.push(registrationData);
      await saveData('registrations', existing);
      return true;
    } catch (error) {
      console.log('خطا در ذخیره ثبت‌نام:', error);
      return false;
    }
  };
  // ===================================================

  // ========== پرداخت ==========
  const handlePayment = async () => {
    setLoading(true);

    // ۱. ساختن داده
    const data = buildRegistrationData();

    // ۲. ارسال به سرور (اگه سرور موجود بود)
    const serverResult = await sendToServer(data);
    
    if (!serverResult.success) {
      // اگه سرور در دسترس نبود، از روش شبیه‌سازی استفاده کن
      console.log('⚠️ سرور در دسترس نیست، استفاده از حالت شبیه‌سازی');
    }

    // ۳. شبیه‌سازی پرداخت (فعلاً)
    setTimeout(async () => {
      setLoading(false);
      
      // ۴. ذخیره در گوشی
      const saved = await saveRegistration();
      
      if (saved) {
        Alert.alert(
          '✅ ثبت‌نام نهایی شد',
          'فرزند شما با موفقیت ثبت‌نام شد.\nاطلاعات ثبت‌نام ذخیره شد.',
          [
            {
              text: 'باشه',
              onPress: () => navigation.navigate('Home'),
            },
          ]
        );
      } else {
        Alert.alert('خطا', 'مشکل در ذخیره‌سازی ثبت‌نام');
      }
    }, 2000);
  };
  // ===================================================

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>💳 هزینه‌های ثبت‌نام</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>👶 نام فرزند: {form?.firstName || '-'} {form?.lastName || '-'}</Text>
        <Text style={styles.infoText}>📅 تاریخ تولد: {form?.birthDate || '-'}</Text>
        <Text style={styles.infoText}>👨 نام پدر: {form?.fatherName || '-'}</Text>
        <Text style={styles.infoText}>👩 نام مادر: {form?.motherName || '-'}</Text>
        <Text style={styles.infoText}>📞 تلفن: {form?.phone || '-'}</Text>
      </View>

      <View style={styles.costCard}>
        {costs.map((item, index) => (
          <View key={index} style={styles.costRow}>
            <Text style={styles.costTitle}>{item.title}</Text>
            <Text style={styles.costAmount}>{item.amount} ریال</Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalTitle}>💰 مجموع قابل پرداخت</Text>
          <Text style={styles.totalAmount}>{totalFormatted} ریال</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.payBtn, loading && styles.disabledBtn]}
        onPress={handlePayment}
        disabled={loading}
      >
        <Text style={styles.payBtnText}>
          {loading ? '⏳ در حال اتصال به درگاه...' : '💳 پرداخت و ثبت‌نام نهایی'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← بازگشت</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  infoCard: { backgroundColor: '#e3f2fd', padding: 16, borderRadius: 12, marginBottom: 16 },
  infoText: { fontSize: 16, color: '#333', marginVertical: 2 },
  costCard: { backgroundColor: '#fff', padding: 16, borderRadius: 12, elevation: 2, marginBottom: 20 },
  costRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  costTitle: { fontSize: 16, color: '#333' },
  costAmount: { fontSize: 16, color: '#555' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 2, borderTopColor: '#4CAF50' },
  totalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  totalAmount: { fontSize: 18, fontWeight: 'bold', color: '#4CAF50' },
  payBtn: { backgroundColor: '#FF9800', padding: 16, borderRadius: 12, alignItems: 'center' },
  payBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  disabledBtn: { opacity: 0.6 },
  backBtn: { marginTop: 16, alignItems: 'center' },
  backText: { color: '#2196F3', fontSize: 16 },
});