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
import { supabase } from './lib/supabase'; // updated relative path

const { width } = Dimensions.get('window');

const SignupScreen: React.FC = () => {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSignup = async () => {
    if (!email || !password || !confirmPassword) {
      alert('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      // Redirect to Login page
      alert('Account created! Please log in.');
      router.push('/login');
    } catch (err: any) {
      alert(err.message || 'Signup failed. Please try again.');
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
        <Text style={styles.subtitle}>Join the movement to reduce food waste</Text>
      </Animated.View>

      {/* Signup Form */}
      <Animated.View style={[styles.form, { opacity: fadeAnim }]}>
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

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#888"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {/* Signup Button */}
        <TouchableOpacity onPress={handleSignup} disabled={loading}>
          <LinearGradient
            colors={loading ? ['#666', '#777'] : ['#06ffa5', '#00d4ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Creating account...' : 'Sign Up'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Login Link */}
        <TouchableOpacity
          onPress={() => router.push('/LoginScreen')}
          style={styles.loginLink}
        >
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginHighlight}>Login here</Text>
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
};

export default SignupScreen;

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
    fontSize: 16,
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
  loginLink: { marginTop: 20, alignItems: 'center' },
  loginText: { color: '#fff', fontSize: 15, opacity: 0.7 },
  loginHighlight: { color: '#ff006e', fontWeight: 'bold' },
});
