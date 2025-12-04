import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const Homescreen: React.FC = () => {
  const router = useRouter();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <LinearGradient
      colors={['#0a0a0a', '#1a1a2e', '#16213e']}
      style={styles.container}
    >
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.title}>HUNGER CONNECT</Text>
        <Text style={styles.subtitle}>Surplus Food to Those in Need</Text>
      </Animated.View>

      <View style={styles.grid}>
        <TouchableOpacity style={styles.card} onPress={() => router.push('/ShareSurplus')}>
          <LinearGradient colors={['#ff006e', '#fb5607']} style={styles.cardGradient}>
            <Ionicons name="fast-food" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Share Surplus</Text>
            <Text style={styles.cardSubText}>Donate remaining food</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/LocateMeal')}>
          <LinearGradient colors={['#8338ec', '#3a86ff']} style={styles.cardGradient}>
            <Ionicons name="location" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Locate Meals</Text>
            <Text style={styles.cardSubText}>Find available food nearby</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/trackimpact')}>
          <LinearGradient colors={['#06ffa5', '#00d4ff']} style={styles.cardGradient}>
            <Ionicons name="bar-chart" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Track Impact</Text>
            <Text style={styles.cardSubText}>See meals saved & waste reduced</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/joinmember')}>
          <LinearGradient colors={['#ffbe0b', '#fb5607']} style={styles.cardGradient}>
            <Ionicons name="heart" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Join Network</Text>
            <Text style={styles.cardSubText}>Connect with donors & recipients</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/learn more')}>
          <LinearGradient colors={['#00d4ff', '#8338ec']} style={styles.cardGradient}>
            <Ionicons name="information-circle" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Learn More</Text>
            <Text style={styles.cardSubText}>About Hunger Connect</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => router.push('/settings')}>
          <LinearGradient colors={['#06ffa5', '#00d4ff']} style={styles.cardGradient}>
            <Ionicons name="settings" size={40} color="#ffffff" />
            <Text style={styles.cardText}>Settings</Text>
            <Text style={styles.cardSubText}>App Preferences</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Empowering Communities, One Meal at a Time</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingBottom: 30 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#00d4ff', textShadowColor: '#00d4ff', textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 10, letterSpacing: 2 },
  subtitle: { fontSize: 18, color: '#ffffff', marginTop: 10, opacity: 0.8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', width: width * 0.9 },
  card: { width: width * 0.4, height: 140, margin: 10, borderRadius: 15, overflow: 'hidden', shadowColor: '#00d4ff', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.5, shadowRadius: 10, elevation: 10 },
  cardGradient: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 10 },
  cardText: { fontSize: 16, color: '#ffffff', marginTop: 10, fontWeight: 'bold', textAlign: 'center' },
  cardSubText: { fontSize: 12, color: '#ffffff', marginTop: 5, opacity: 0.8, textAlign: 'center' },
  footer: { alignItems: 'center' },
  footerText: { fontSize: 14, color: '#ffffff', opacity: 0.6 },
});

export default Homescreen;
