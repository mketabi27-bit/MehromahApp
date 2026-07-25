import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import { getData } from '../utils/storage';

export default function TeacherPanel({ user, onLogout, navigation }) {
  const [children, setChildren] = useState([]);

  useEffect(() => {
    loadChildren();
  }, []);

  const loadChildren = async () => {
    const data = (await getData('children')) || [];
    setChildren(data);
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
        <Text style={styles.name}>{item.name}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.attendanceBtn} 
          onPress={() => navigation.navigate('Attendance', { child: item })}
        >
          <Text style={styles.btnText}>✅</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.reportBtn} 
          onPress={() => navigation.navigate('Report', { child: item })}
        >
          <Text style={styles.btnText}>📝</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🧑‍🏫 پنل مربی</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.notifBtn} 
            onPress={() => navigation.navigate('Notifications', { user: user })}
          >
            <Text style={styles.notifText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.logoutBtn} 
            onPress={onLogout}
          >
            <Text style={styles.logoutText}>خروج</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.listTitle}>👶 لیست کودکان</Text>
      <FlatList
        data={children}
        keyExtractor={(item) => item.id}
        renderItem={renderChild}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  notifBtn: { marginRight: 15 },
  notifText: { fontSize: 28 },
  logoutBtn: { backgroundColor: '#e74c3c', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  listTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  listContent: { paddingBottom: 20 },
  card: { 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 12, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 10, 
    elevation: 2 
  },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  placeholderAvatar: { backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  placeholderText: { fontSize: 20 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#2c3e50' },
  actions: { flexDirection: 'row' },
  attendanceBtn: { backgroundColor: '#2ecc71', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginRight: 8 },
  reportBtn: { backgroundColor: '#3498db', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
});