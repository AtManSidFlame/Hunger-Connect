// app/LoginScreen.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';
import { supabase } from './lib/supabase'; // Make sure path is correct

const { width } = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  // ✅ Updated login process
  const handleLogin = async () => {
    if (!name || !email || !password) {
      alert('Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (!data.session) {
        alert('Login failed. Please check your credentials.');
        return;
      }

      // Optional: update user's name in your database if needed
      await supabase
        .from('profiles') // Assuming you have a "profiles" table linked to auth
        .upsert({ id: data.user.id, name }) // Upsert by user id
        .eq('id', data.user.id);

      alert('Logged in successfully!');
      router.replace('/(tabs)/'); // Redirect to main app layout
    } catch (err: any) {
      alert(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e', '#16213e']}
      style={styles.container}
    >
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Ionicons
          name="fast-food"
          size={60}
          color="#ff006e"
          style={styles.icon}
        />
        <Text style={styles.title}>HUNGER CONNECT</Text>
        <Text style={styles.subtitle}>Surplus Food to Those in Need</Text>
      </Animated.View>

      {/* Login Form */}
      <Animated.View style={[styles.form, { opacity: fadeAnim }]}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Your Name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          placeholderTextColor="#888"
          value={email}
          autoCapitalize="none"
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Login Button */}
        <TouchableOpacity onPress={handleLogin} disabled={loading}>
          <LinearGradient
            colors={loading ? ['#666', '#777'] : ['#ff006e', '#fb5607']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Logging in...' : 'Login'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Signup Link */}
        <TouchableOpacity
          onPress={() => router.push('/Signup')}
          style={styles.signupLink}
        >
          <Text style={styles.signupText}>
            New here?{' '}
            <Text style={styles.signupHighlight}>Create an account</Text>
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 50 },
  icon: {
    marginBottom: 20,
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#00d4ff',
    textShadowColor: '#00d4ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: '#ffffff',
    marginTop: 10,
    opacity: 0.8,
    textAlign: 'center',
  },

  form: { width: width * 0.85, marginTop: 20 },
  label: { fontSize: 16, color: '#00d4ff', fontWeight: 'bold', marginBottom: 6 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 12,
    marginTop: 10,
  },
  buttonText: { fontSize: 18, color: '#fff', fontWeight: 'bold', letterSpacing: 1 },

  signupLink: { marginTop: 20, alignItems: 'center' },
  signupText: { color: '#fff', fontSize: 15, opacity: 0.7 },
  signupHighlight: { color: '#06ffa5', fontWeight: 'bold' },
});
