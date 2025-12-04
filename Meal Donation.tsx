// app/MealsDonated.tsx
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import { supabase } from './lib/supabase';

const { width } = Dimensions.get('window');

interface Meal {
  id: string;
  name: string;
  quantity: number;
  donor: string;
  contact?: string;
  date: string;
}

const MealsDonated: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  // Get new meal passed from DonateMeal page
  const params = useLocalSearchParams();
  const newMeal = params.newMeal ? JSON.parse(params.newMeal as string) : null;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();

    fetchMeals();
  }, []);

  useEffect(() => {
    if (newMeal) {
      setMeals(prev => [newMeal, ...prev]); // Add new meal on top
    }
  }, [newMeal]);

  const fetchMeals = async () => {
    try {
      const { data, error } = await supabase
        .from('meals_donated')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setMeals(data as Meal[]);
    } catch (err) {
      console.log('Error fetching meals:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Meal }) => (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.cardHeader}>
        <Ionicons name="fast-food" size={28} color="#ff006e" />
        <Text style={styles.cardTitle}>{item.name}</Text>
      </View>
      <Text style={styles.cardText}>Donor: {item.donor}</Text>
      {item.contact && <Text style={styles.cardText}>Contact: {item.contact}</Text>}
      <Text style={styles.cardText}>Quantity: {item.quantity}</Text>
      <Text style={styles.cardText}>Date: {new Date(item.date).toLocaleDateString()}</Text>
    </LinearGradient>
  );

  return (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e', '#16213e']}
      style={styles.container}
    >
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Ionicons name="fast-food" size={60} color="#ff006e" style={styles.icon} />
        <Text style={styles.title}>MEALS DONATED</Text>
        <Text style={styles.subtitle}>See all meals shared with the community</Text>
      </Animated.View>

      {/* Meals List */}
      <Animated.View style={{ flex: 1, width: width * 0.9, opacity: fadeAnim }}>
        {loading ? (
          <Text style={styles.loadingText}>Loading meals...</Text>
        ) : meals.length === 0 ? (
          <Text style={styles.loadingText}>No meals donated yet.</Text>
        ) : (
          <FlatList
            data={meals}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Animated.View>
    </LinearGradient>
  );
};

export default MealsDonated;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 30 },
  icon: {
    marginBottom: 10,
    textShadowColor: '#ff006e',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00d4ff',
    textShadowColor: '#00d4ff',
    textShadowRadius: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 6,
    opacity: 0.7,
    textAlign: 'center',
  },
  loadingText: { color: '#fff', textAlign: 'center', marginTop: 50, fontSize: 16 },
  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: '#00d4ff',
    borderWidth: 1,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00fff7',
    marginLeft: 10,
    textShadowColor: '#00fff7',
    textShadowRadius: 5,
  },
  cardText: { fontSize: 14, color: '#fff', marginTop: 3, opacity: 0.8 },
});
