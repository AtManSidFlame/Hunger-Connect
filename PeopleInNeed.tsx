import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, FlatList, Platform, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { supabase } from './lib/supabase';

const { width } = Dimensions.get('window');

interface Person {
  id: string;
  name: string;
  location: string;
  need: string;
  date: string;
}

const PeopleInNeed: React.FC = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 1200, useNativeDriver: true }).start();

    // Initial fetch
    fetchPeople();

    // Realtime subscription
    const channel = supabase
      .channel('realtime-people')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'people_in_need' },
        (payload) => {
          const newPerson = payload.new as Person;
          setPeople((prev) => [newPerson, ...prev]);

          // Show notification
          if (Platform.OS === 'android') {
            ToastAndroid.show(`New request from ${newPerson.name}`, ToastAndroid.LONG);
          } else {
            console.log('New request:', newPerson.name);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchPeople = async () => {
    try {
      const { data, error } = await supabase
        .from('people_in_need')
        .select('*')
        .order('date', { ascending: false });
      if (error) throw error;
      setPeople(data as Person[]);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Person }) => (
    <LinearGradient colors={['#0a0a0a', '#1a1a2e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name="alert-circle" size={28} color="#ff006e" />
        <Text style={styles.cardTitle}>{item.name}</Text>
      </View>
      <Text style={styles.cardText}>Location: {item.location}</Text>
      <Text style={styles.cardText}>Need: {item.need}</Text>
      <Text style={styles.cardText}>Date: {new Date(item.date).toLocaleDateString()}</Text>
    </LinearGradient>
  );

  return (
    <LinearGradient colors={['#0a0a0a', '#1a1a2e', '#16213e']} style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Ionicons name="alert-circle" size={60} color="#ff006e" style={styles.icon} />
        <Text style={styles.title}>PEOPLE IN NEED</Text>
        <Text style={styles.subtitle}>Real-time list of people needing meals</Text>
      </Animated.View>

      <Animated.View style={{ flex: 1, width: width * 0.9, opacity: fadeAnim }}>
        {loading ? (
          <Text style={styles.loadingText}>Loading people...</Text>
        ) : people.length === 0 ? (
          <Text style={styles.loadingText}>No people in need.</Text>
        ) : (
          <FlatList
            data={people}
            keyExtractor={(i) => i.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Animated.View>
    </LinearGradient>
  );
};

export default PeopleInNeed;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 30 },
  icon: { marginBottom: 10, textShadowColor: '#ff006e', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 15 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#00d4ff', textShadowColor: '#00d4ff', textShadowRadius: 10, letterSpacing: 2 },
  subtitle: { fontSize: 16, color: '#fff', marginTop: 6, opacity: 0.7, textAlign: 'center' },
  loadingText: { color: '#fff', textAlign: 'center', marginTop: 50, fontSize: 16 },
  card: { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: '#ff006e', borderWidth: 1, borderRadius: 15, padding: 15, marginBottom: 15 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#ff006e', marginLeft: 10, textShadowColor: '#ff006e', textShadowRadius: 5 },
  cardText: { fontSize: 14, color: '#fff', marginTop: 3, opacity: 0.8 },
});
