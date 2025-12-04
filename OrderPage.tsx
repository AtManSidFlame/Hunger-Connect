import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import { supabase } from './lib/supabase';

const { width } = Dimensions.get('window');

interface Order {
  id: string;
  name: string;
  quantity: number;
  requester: string;
  contact?: string;
  created_at: string;
}

const Orders: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch initial orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data, error } = await supabase
          .from('people_who_want')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) throw error;
        setOrders(data as Order[]);
      } catch (err) {
        console.log('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel('people_who_want_channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'people_who_want' },
        (payload) => {
          const newOrder = payload.new as Order;

          if (payload.eventType === 'INSERT') {
            setOrders(prevOrders => [newOrder, ...prevOrders]);
            Alert.alert('New Request', `${newOrder.requester} needs ${newOrder.quantity} ${newOrder.name}`);
          } else if (payload.eventType === 'UPDATE') {
            setOrders(prevOrders => prevOrders.map(o => o.id === newOrder.id ? newOrder : o));
          } else if (payload.eventType === 'DELETE') {
            setOrders(prevOrders => prevOrders.filter(o => o.id !== newOrder.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Fade-in animation
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  const renderItem = ({ item }: { item: Order }) => (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.cardHeader}>
        <Ionicons name="people" size={28} color="#ff006e" />
        <Text style={styles.cardTitle}>{item.name}</Text>
      </View>
      <Text style={styles.cardText}>Requester: {item.requester}</Text>
      {item.contact && <Text style={styles.cardText}>Contact: {item.contact}</Text>}
      <Text style={styles.cardText}>Quantity: {item.quantity}</Text>
      <Text style={styles.cardText}>
        Requested on: {new Date(item.created_at).toLocaleString()}
      </Text>
    </LinearGradient>
  );

  return (
    <LinearGradient colors={['#0a0a0a', '#1a1a2e', '#16213e']} style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Ionicons name="people" size={60} color="#ff006e" style={styles.icon} />
        <Text style={styles.title}>ORDERS / REQUESTS</Text>
        <Text style={styles.subtitle}>Real-time requests from people in need</Text>
      </Animated.View>

      <Animated.View style={{ flex: 1, width: width * 0.9, opacity: fadeAnim }}>
        {loading ? (
          <Text style={styles.loadingText}>Loading requests...</Text>
        ) : orders.length === 0 ? (
          <Text style={styles.loadingText}>No requests yet.</Text>
        ) : (
          <FlatList
            data={orders}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Animated.View>
    </LinearGradient>
  );
};

export default Orders;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 30 },
  icon: { marginBottom: 10, textShadowColor: '#ff006e', textShadowRadius: 15 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#00d4ff', textShadowRadius: 10, letterSpacing: 2 },
  subtitle: { fontSize: 16, color: '#fff', marginTop: 6, opacity: 0.7, textAlign: 'center' },
  loadingText: { color: '#fff', textAlign: 'center', marginTop: 50, fontSize: 16 },
  card: { backgroundColor: 'rgba(255,255,255,0.05)', borderColor: '#00d4ff', borderWidth: 1, borderRadius: 15, padding: 15, marginBottom: 15 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#00fff7', marginLeft: 10, textShadowRadius: 5 },
  cardText: { fontSize: 14, color: '#fff', marginTop: 3, opacity: 0.8 },
});
