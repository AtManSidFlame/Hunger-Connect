// app/DonateMeal.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from './lib/supabase';

const DonateMeal: React.FC = () => {
  const router = useRouter();

  const [mealName, setMealName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [donorName, setDonorName] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDonate = async () => {
    if (!mealName || !quantity || !donorName || !contact) {
      Alert.alert('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('meals_donated')
        .insert([
          {
            name: mealName,
            quantity: parseInt(quantity, 10),
            donor: donorName,
            contact,
            date: new Date().toISOString(),
          },
        ])
        .select();

      if (error) throw error;

      if (data && data.length > 0) {
        const newMeal = data[0];
        router.replace({
          pathname: '/MealsDonated',
          params: { newMeal: JSON.stringify(newMeal) },
        });
      }

      setMealName('');
      setQuantity('');
      setDonorName('');
      setContact('');

    } catch (err: any) {
      Alert.alert('Error', err.message || 'Donation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#1c1c2e', '#0f0f1f']} style={styles.container}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingBottom: 50 }}>
        <Ionicons name="fast-food" size={80} color="#ff4d6d" style={styles.icon} />
        <Text style={styles.title}>Donate a Meal</Text>
        <Text style={styles.subtitle}>Share surplus food with those in need</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Meal Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Sandwiches"
            placeholderTextColor="#bbb"
            value={mealName}
            onChangeText={setMealName}
          />

          <Text style={styles.label}>Quantity</Text>
          <TextInput
            style={styles.input}
            placeholder="Number of meals"
            placeholderTextColor="#bbb"
            keyboardType="numeric"
            value={quantity}
            onChangeText={setQuantity}
          />

          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Donor Name"
            placeholderTextColor="#bbb"
            value={donorName}
            onChangeText={setDonorName}
          />

          <Text style={styles.label}>Contact</Text>
          <TextInput
            style={styles.input}
            placeholder="Phone or Email"
            placeholderTextColor="#bbb"
            value={contact}
            onChangeText={setContact}
          />

          <TouchableOpacity onPress={handleDonate} disabled={loading} activeOpacity={0.8}>
            <LinearGradient
              colors={loading ? ['#555', '#777'] : ['#ff4d6d', '#ff8a3d']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>{loading ? 'Donating...' : 'Donate Meal'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default DonateMeal;

const styles = StyleSheet.create({
  container: { flex: 1 },
  icon: { marginTop: 40, marginBottom: 15, textShadowColor: '#ff4d6d', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 10 },
  title: { fontSize: 34, fontWeight: 'bold', color: '#ff6b81', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#fff', opacity: 0.8, textAlign: 'center', marginBottom: 25 },
  form: { width: '90%' },
  label: { fontSize: 16, color: '#ff8a3d', fontWeight: '600', marginBottom: 6 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: '#ff4d6d',
    borderRadius: 15,
    padding: 14,
    color: '#fff',
    marginBottom: 18,
    fontSize: 16,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#ff4d6d',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    marginTop: 10,
  },
  buttonText: { fontSize: 18, color: '#fff', fontWeight: 'bold', letterSpacing: 1 },
});
