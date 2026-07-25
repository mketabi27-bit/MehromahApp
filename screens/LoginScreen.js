import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { saveData, getData } from '../utils/storage';

export default function LoginScreen({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('parent');
  const [isRegister, setIsRegister] = useState(false);

  const handleRegister = async () => {
    if (!name || !phone || !password) {
      Alert.alert('خطا', 'همه فیلدها را پر کن');
      return;
    }

    // اعتبارسنجی شماره تلفن (حداقل ۱۱ رقم)
    if (phone.length < 11) {
      Alert.alert('خطا', 'شماره تلفن باید حداقل ۱۱ رقم باشد');
      return;
    }

    const users = (await getData('users')) || [];
    const exist = users.find(u => u.phone === phone);
    if (exist) {
      Alert.alert('خطا', 'این شماره قبلاً ثبت شده');
      return;
    }

    const newUser = { 
      id: Date.now(), 
      name, 
      phone,  // <-- به جای ایمیل، شماره تلفن ذخیره می‌شه
      password, 
      role 
    };
    users.push(newUser);
    await saveData('users', users);
    Alert.alert('✅ ثبت‌نام موفق', `نقش شما: ${role === 'admin' ? 'مدیر' : role === 'teacher' ? 'مربی' : 'والدین'}`);
    setName('');
    setPhone('');
    setPassword('');
    setIsRegister(false);
  };

  const handleLogin = async () => {
    if (!phone || !password) {
      Alert.alert('خطا', 'شماره تلفن و رمز را وارد کن');
      return;
    }

    const users = (await getData('users')) || [];
    const user = users.find(u => u.phone === phone && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      Alert.alert('خطا', 'شماره تلفن یا رمز عبور اشتباه است');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🧸 {isRegister ? 'ثبت‌نام' : 'ورود'}</Text>

      {isRegister && (
        <>
          <TextInput style={styles.input} placeholder="نام کامل" value={name} onChangeText={setName} />
          <View style={styles.roleContainer}>
            <TouchableOpacity style={[styles.roleBtn, role === 'admin' && styles.roleActive]} onPress={() => setRole('admin')}>
              <Text style={styles.roleText}>مدیر</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleBtn, role === 'teacher' && styles.roleActive]} onPress={() => setRole('teacher')}>
              <Text style={styles.roleText}>مربی</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.roleBtn, role === 'parent' && styles.roleActive]} onPress={() => setRole('parent')}>
              <Text style={styles.roleText}>والدین</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <TextInput 
        style={styles.input} 
        placeholder="📱 شماره تلفن" 
        value={phone} 
        onChangeText={setPhone} 
        keyboardType="phone-pad"
        maxLength={11}
      />
      <TextInput 
        style={styles.input} 
        placeholder="🔒 رمز عبور" 
        value={password} 
        onChangeText={setPassword} 
        secureTextEntry 
      />

      <TouchableOpacity style={styles.button} onPress={isRegister ? handleRegister : handleLogin}>
        <Text style={styles.buttonText}>{isRegister ? 'ثبت‌نام' : 'ورود'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text style={styles.switchText}>
          {isRegister ? 'قبلاً ثبت‌نام کردی؟ وارد شو' : 'حساب نداری؟ ثبت‌نام کن'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f9f3e8' },
  title: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#4A2C2C' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 15, marginBottom: 15, borderWidth: 1, borderColor: '#e0d6c8', fontSize: 16 },
  button: { backgroundColor: '#f5b042', padding: 16, borderRadius: 30, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  switchText: { marginTop: 20, color: '#8B6B4A', textAlign: 'center', fontSize: 16 },
  roleContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
  roleBtn: { padding: 10, borderRadius: 20, backgroundColor: '#e0d6c8', paddingHorizontal: 20 },
  roleActive: { backgroundColor: '#f5b042' },
  roleText: { fontWeight: 'bold', color: '#4A2C2C' },
});