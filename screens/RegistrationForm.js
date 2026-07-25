import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

export default function RegistrationForm({ navigation }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    fatherName: '',
    motherName: '',
    nationalCode: '',
    address: '',
    phone: '',
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const validateForm = () => {
    const { firstName, lastName, birthDate, fatherName, motherName, nationalCode, address, phone } = form;
    if (!firstName || !lastName || !birthDate || !fatherName || !motherName || !nationalCode || !address || !phone) {
      Alert.alert('خطا', 'لطفاً همه فیلدها را پر کنید');
      return false;
    }
    if (nationalCode.length !== 10) {
      Alert.alert('خطا', 'کد ملی باید ۱۰ رقم باشد');
      return false;
    }
    if (phone.length !== 11) {
      Alert.alert('خطا', 'شماره تلفن باید ۱۱ رقم باشد');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      navigation.navigate('PaymentScreen', { form });
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📋 فرم ثبت‌نام</Text>
      <Text style={styles.subtitle}>پیش‌دبستانی مهر ۱۴۰۵</Text>

      <View style={styles.form}>
        <Text style={styles.label}>نام فرزند</Text>
        <TextInput style={styles.input} value={form.firstName} onChangeText={(v) => handleChange('firstName', v)} />

        <Text style={styles.label}>نام خانوادگی فرزند</Text>
        <TextInput style={styles.input} value={form.lastName} onChangeText={(v) => handleChange('lastName', v)} />

        <Text style={styles.label}>تاریخ تولد (مثال: ۱۴۰۰/۰۵/۱۲)</Text>
        <TextInput style={styles.input} value={form.birthDate} onChangeText={(v) => handleChange('birthDate', v)} />

        <Text style={styles.label}>نام پدر</Text>
        <TextInput style={styles.input} value={form.fatherName} onChangeText={(v) => handleChange('fatherName', v)} />

        <Text style={styles.label}>نام مادر</Text>
        <TextInput style={styles.input} value={form.motherName} onChangeText={(v) => handleChange('motherName', v)} />

        <Text style={styles.label}>کد ملی</Text>
        <TextInput style={styles.input} keyboardType="numeric" maxLength={10} value={form.nationalCode} onChangeText={(v) => handleChange('nationalCode', v)} />

        <Text style={styles.label}>آدرس</Text>
        <TextInput style={[styles.input, styles.textArea]} multiline numberOfLines={3} value={form.address} onChangeText={(v) => handleChange('address', v)} />

        <Text style={styles.label}>شماره تلفن</Text>
        <TextInput style={styles.input} keyboardType="phone-pad" maxLength={11} value={form.phone} onChangeText={(v) => handleChange('phone', v)} />

        <TouchableOpacity style={styles.nextBtn} onPress={handleSubmit}>
          <Text style={styles.nextBtnText}>مرحله بعد ←</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: 16, color: '#888', marginBottom: 20 },
  form: { backgroundColor: '#fff', padding: 16, borderRadius: 12, elevation: 2 },
  label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 12 },
  textArea: { height: 80, textAlignVertical: 'top' },
  nextBtn: { backgroundColor: '#4CAF50', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  nextBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});