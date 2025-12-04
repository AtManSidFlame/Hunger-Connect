import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Settings: React.FC = () => {
  const router = useRouter();

  return (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e', '#16213e']}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#00d4ff" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Settings */}
        <Text style={styles.sectionTitle}>Profile</Text>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/EditProfile')}>
          <Ionicons name="person" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/ChangePassword')}>
          <Ionicons name="lock-closed" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Change Password</Text>
        </TouchableOpacity>

        {/* App Settings */}
        <Text style={styles.sectionTitle}>App</Text>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/Notifications')}>
          <Ionicons name="notifications" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/Privacy')}>
          <Ionicons name="shield-checkmark" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Privacy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/Language')}>
          <Ionicons name="globe" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Language</Text>
        </TouchableOpacity>

        {/* Other */}
        <Text style={styles.sectionTitle}>Other</Text>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/About')}>
          <Ionicons name="information-circle" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>About Hunger Connect</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => router.push('/Help')}>
          <Ionicons name="help-circle" size={22} color="#00d4ff" style={styles.icon} />
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={[styles.option, styles.logout]} onPress={() => router.push('/Logout')}>
          <Ionicons name="exit" size={22} color="#ff4d4d" style={styles.icon} />
          <Text style={[styles.optionText, { color: '#ff4d4d' }]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: { marginRight: 15 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00d4ff',
    textShadowColor: '#00d4ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 1,
  },
  content: { paddingHorizontal: 20, paddingBottom: 20 },
  sectionTitle: {
    fontSize: 20,
    color: '#06ffa5',
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  icon: { marginRight: 15 },
  optionText: { fontSize: 16, color: '#ffffff' },
  logout: { backgroundColor: 'rgba(255,77,77,0.15)' },
});

export default Settings;
