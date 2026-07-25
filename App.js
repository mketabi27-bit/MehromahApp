import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// ===== صفحات ورود و اصلی =====
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import AdminPanel from './screens/AdminPanel';
import TeacherPanel from './screens/TeacherPanel';
import ParentDashboard from './screens/ParentDashboard';
import AdminNewsManager from './screens/AdminNewsManager';
import RegistrationsList from './screens/RegistrationsList';

// ===== صفحات ثبت‌نام و پرداخت =====
import RegistrationInfo from './screens/RegistrationInfo';
import RegistrationForm from './screens/RegistrationForm';
import PaymentScreen from './screens/PaymentScreen';

// ===== صفحات وظیفه‌ای =====
import Attendance from './screens/Attendance';
import Report from './screens/Report';
import EditChild from './screens/EditChild';
import EditReport from './screens/EditReport';
import Statistics from './screens/Statistics';
import Settings from './screens/Settings';
import Notifications from './screens/Notifications';
import ChildProfile from './screens/ChildProfile';
import ReportPDF from './screens/ReportPDF';

// ===== ابزار ذخیره‌سازی =====
import { getData, saveData, removeData } from './utils/storage';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const loggedUser = await getData('currentUser');
    if (loggedUser) setUser(loggedUser);
  };

  const handleLogin = async (userData) => {
    setUser(userData);
    await saveData('currentUser', userData);
  };

  const handleLogout = async () => {
    setUser(null);
    await removeData('currentUser');
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          // ===== صفحات قبل از ورود =====
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Login">
              {props => <LoginScreen {...props} onLogin={handleLogin} />}
            </Stack.Screen>
            {/* صفحات ثبت‌نام و پرداخت (قبل از ورود) */}
            <Stack.Screen name="RegistrationInfo" component={RegistrationInfo} />
            <Stack.Screen name="RegistrationForm" component={RegistrationForm} />
            <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
          </>
        ) : (
          // ===== صفحات پس از ورود =====
          <>
            {/* صفحه مدیریت (ادمین) */}
            {user.role === 'admin' && (
              <>
                <Stack.Screen name="AdminPanel">
                  {props => <AdminPanel {...props} user={user} onLogout={handleLogout} />}
                </Stack.Screen>
                <Stack.Screen name="AdminNewsManager" component={AdminNewsManager} />
                <Stack.Screen name="RegistrationsList" component={RegistrationsList} />
              </>
            )}

            {/* صفحه مربی */}
            {user.role === 'teacher' && (
              <Stack.Screen name="TeacherPanel">
                {props => <TeacherPanel {...props} user={user} onLogout={handleLogout} />}
              </Stack.Screen>
            )}

            {/* صفحه والدین */}
            {user.role === 'parent' && (
              <Stack.Screen name="ParentDashboard">
                {props => <ParentDashboard {...props} user={user} onLogout={handleLogout} />}
              </Stack.Screen>
            )}

            {/* صفحات مشترک */}
            <Stack.Screen name="Attendance" component={Attendance} />
            <Stack.Screen name="Report" component={Report} />
            <Stack.Screen name="EditChild" component={EditChild} />
            <Stack.Screen name="EditReport" component={EditReport} />
            <Stack.Screen name="Statistics" component={Statistics} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="Notifications" component={Notifications} />
            <Stack.Screen name="ChildProfile" component={ChildProfile} />
            <Stack.Screen name="ReportPDF" component={ReportPDF} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}