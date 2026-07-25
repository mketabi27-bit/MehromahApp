import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  RefreshControl,
} from 'react-native';
import { getData } from '../utils/storage';

export default function HomeScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    const data = (await getData('news')) || [];
    const sorted = data.sort((a, b) => new Date(b.date) - new Date(a.date));
    setNews(sorted);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadNews();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* هدر با لوگو */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>🏫</Text>
          <Text style={styles.kindergartenName}>مهر و ماه</Text>
        </View>
        <Text style={styles.subtitle}>مهدکودک و پیش‌دبستانی</Text>
      </View>

      {/* دکمه‌های ورود و ثبت‌نام */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.btnText}>🔑 ورود</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() => navigation.navigate('Login', { register: true })}
        >
          <Text style={styles.btnText}>📝 ثبت‌نام</Text>
        </TouchableOpacity>
      </View>

      {/* ========== کارت پیش‌ثبت‌نام پیش‌دبستانی ========== */}
      <View style={styles.regCard}>
        <View style={styles.regHeader}>
          <Text style={styles.regTitle}>📢 پیش‌ثبت‌نام پیش‌دبستانی مهر ۱۴۰۵</Text>
          <Text style={styles.regDate}>۱۴۰۵/۰۱/۱۵</Text>
        </View>
        <Text style={styles.regContent}>
          ثبت‌نام دوره‌ی پیش‌دبستانی سال تحصیلی ۱۴۰۵-۱۴۰۴ آغاز شد.
          {'\n'}ظرفیت محدود - برای ثبت‌نام کلیک کنید.
        </Text>
        <TouchableOpacity
          style={styles.regBtn}
          onPress={() => navigation.navigate('RegistrationInfo')}
        >
          <Text style={styles.regBtnText}>📝 ثبت‌نام فرزند من</Text>
        </TouchableOpacity>
      </View>
      {/* ================================================== */}

      {/* بخش اخبار و اطلاعیه‌ها */}
      <View style={styles.newsSection}>
        <Text style={styles.sectionTitle}>📢 اخبار و اطلاعیه‌ها</Text>
        {news.length === 0 ? (
          <View style={styles.emptyNews}>
            <Text style={styles.emptyText}>هیچ خبری برای نمایش وجود ندارد</Text>
          </View>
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
            </View>
          ))
        )}
      </View>

      {/* اطلاعات تماس */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>📞 ۰۲۱-۱۲۳۴۵۶۷۸</Text>
        <Text style={styles.footerText}>📍 تهران، خیابان آزادی</Text>
        <Text style={styles.footerText}>⏰ شنبه تا پنجشنبه ۸ الی ۱۷</Text>
      </View>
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
    elevation: 5,
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  logoText: { fontSize: 40, marginRight: 10 },
  kindergartenName: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 18, color: '#e8f5e9' },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 15,
    elevation: 5,
  },
  loginBtn: {
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  registerBtn: {
    backgroundColor: '#FF9800',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  // استایل‌های کارت پیش‌ثبت‌نام
  regCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
    borderRightWidth: 5,
    borderRightColor: '#FF9800',
  },
  regHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  regTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', flex: 1 },
  regDate: { fontSize: 12, color: '#999' },
  regContent: { fontSize: 15, color: '#555', lineHeight: 22, marginBottom: 10 },
  regBtn: {
    backgroundColor: '#FF9800',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5,
  },
  regBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  newsSection: { padding: 16 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  emptyNews: { backgroundColor: '#fff', padding: 30, borderRadius: 12, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 16 },
  newsCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  newsTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', flex: 1 },
  newsDate: { fontSize: 12, color: '#999' },
  newsContent: { fontSize: 15, color: '#555', lineHeight: 22 },
  newsImage: { width: '100%', height: 150, borderRadius: 8, marginTop: 8 },
  footer: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  footerText: { fontSize: 16, color: '#555', marginVertical: 3 },
});