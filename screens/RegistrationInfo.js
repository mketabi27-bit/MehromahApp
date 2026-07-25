import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';

export default function RegistrationInfo({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📢 پیش‌ثبت‌نام</Text>
        <Text style={styles.subtitle}>پیش‌دبستانی مهر ۱۴۰۵</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.infoTitle}>🏫 مهدکودک و پیش‌دبستانی مهر و ماه</Text>
        <Text style={styles.infoText}>
          ✨ پیش‌ثبت‌نام دوره‌ی پیش‌دبستانی سال تحصیلی ۱۴۰۵-۱۴۰۴ آغاز شد.
        </Text>
        <Text style={styles.infoText}>
          📅 مهلت ثبت‌نام: ۱۵ فروردین تا ۳۱ اردیبهشت ۱۴۰۵
        </Text>
        <Text style={styles.infoText}>
          👶 گروه سنی: ۴ تا ۶ سال
        </Text>
        <Text style={styles.infoText}>
          📍 ظرفیت محدود - ثبت‌نام به‌صورت اولویت‌بندی
        </Text>
      </View>

      <View style={styles.bulletList}>
        <Text style={styles.bulletItem}>✅ دارای مجوز رسمی از آموزش و پرورش</Text>
        <Text style={styles.bulletItem}>✅ کادری مجرب و متخصص</Text>
        <Text style={styles.bulletItem}>✅ برنامه‌های آموزشی خلاقانه</Text>
        <Text style={styles.bulletItem}>✅ فضای امن و شاد</Text>
      </View>

      <TouchableOpacity
        style={styles.registerBtn}
        onPress={() => navigation.navigate('RegistrationForm')}
      >
        <Text style={styles.registerBtnText}>📝 ثبت‌نام فرزند من</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 18, color: '#e8f5e9', marginTop: 5 },
  card: { backgroundColor: '#fff', margin: 16, padding: 16, borderRadius: 12, elevation: 3 },
  infoTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  infoText: { fontSize: 16, color: '#555', marginVertical: 4 },
  bulletList: { backgroundColor: '#fff', marginHorizontal: 16, padding: 16, borderRadius: 12, elevation: 2 },
  bulletItem: { fontSize: 15, color: '#333', marginVertical: 4 },
  registerBtn: {
    backgroundColor: '#FF9800',
    padding: 16,
    borderRadius: 12,
    margin: 16,
    alignItems: 'center',
  },
  registerBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});