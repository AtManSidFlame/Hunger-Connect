import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { supabase } from './lib/supabase';

const PeopleWhoWant: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name || !contact || !item || !quantity) {
      Alert.alert('Please fill all fields');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.from('people_who_want').insert([
        {
          name,
          contact,
          item,
          quantity: parseInt(quantity, 10),
          created_at: new Date().toISOString(),
        },
      ]);

      if (error) throw error;

      Alert.alert('Request submitted!');
      setName('');
      setContact('');
      setItem('');
      setQuantity('');
    } catch (err: any) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0a0a0a', '#1a1a2e']} style={styles.container}>
      <Ionicons name="people" size={60} color="#ff006e" style={{ marginBottom: 20 }} />
      <Text style={styles.title}>I Need This</Text>

      <TextInput placeholder="Your Name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Contact" style={styles.input} value={contact} onChangeText={setContact} />
      <TextInput placeholder="Item" style={styles.input} value={item} onChangeText={setItem} />
      <TextInput placeholder="Quantity" style={styles.input} value={quantity} onChangeText={setQuantity} keyboardType="numeric" />

      <TouchableOpacity onPress={handleSubmit} disabled={loading}>
        <LinearGradient colors={loading ? ['#555','#777'] : ['#ff006e','#fb5607']} style={styles.button}>
          <Text style={styles.buttonText}>{loading ? 'Submitting...' : 'Submit Request'}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default PeopleWhoWant;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#00d4ff', marginBottom: 20 },
  input: { width: '85%', backgroundColor: '#222', color: '#fff', borderRadius: 12, padding: 12, marginBottom: 15 },
  button: { padding: 15, borderRadius: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});
