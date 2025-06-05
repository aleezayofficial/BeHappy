import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, Platform, Dimensions, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

// Color scheme matching ShareGreeting
const colors = {
  primary: '#1a472a',
  secondary: '#2d5a3d',
  accent: '#4a7c59',
  gold: '#d4af37',
  lightGold: '#f4e79d',
  emerald: '#50c878',
  cream: '#f5f5dc',
  white: '#ffffff',
  dark: '#2c3e50',
  lightText: '#ecf0f1',
  shadow: 'rgba(0,0,0,0.3)',
  gradientStart: '#1a472a',
  gradientEnd: '#2d5a3d',
  cardGradient1: '#f8f9fa',
  cardGradient2: '#ffffff',
};

// Star Background Component
const StarBackground = ({ children }) => {
  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd, colors.dark]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

// Countdown Timer Component
const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isEid, setIsEid] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const eidDate = new Date('2025-06-07T00:00:00');
    const updateTimer = () => {
      const now = new Date();
      const timeDiff = eidDate - now;

      if (timeDiff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        setIsEid(true);
        setShowConfetti(true);
        return;
      }

      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.timerContainer}>
      <LinearGradient
        colors={[colors.cardGradient1, colors.cardGradient2]}
        style={styles.timerCard}
      >
        {isEid ? (
          <Text style={styles.eidMessage}>
            Eid Mubarak! Celebrate the joy of Eid!
          </Text>
        ) : (
          <>
            <Text style={styles.timerTitle}>Eid Countdown</Text>
            <View style={styles.timerRow}>
              <View style={styles.timerBox}>
                <Text style={styles.timerValue}>{timeLeft.days}</Text>
                <Text style={styles.timerLabel}>Days</Text>
              </View>
              <View style={styles.timerSeparator}></View>
              <View style={styles.timerBox}>
                <Text style={styles.timerValue}>{timeLeft.hours}</Text>
                <Text style={styles.timerLabel}>Hours</Text>
              </View>
              <View style={styles.timerSeparator}></View>
              <View style={styles.timerBox}>
                <Text style={styles.timerValue}>{timeLeft.minutes}</Text>
                <Text style={styles.timerLabel}>Minutes</Text>
              </View>
              <View style={styles.timerSeparator}></View>
              <View style={styles.timerBox}>
                <Text style={styles.timerValue}>{timeLeft.seconds}</Text>
                <Text style={styles.timerLabel}>Seconds</Text>
              </View>
            </View>
          </>
        )}
      </LinearGradient>
    </View>
  );
};

const HomeScreen = ({ navigation }:any) => {
  const handleChatBotPress = () => {
    // Add your chatbot navigation or logic here
    console.log('Chatbot button pressed');
    navigation.navigate('ChatScreen')

    // Example: navigation.navigate('ChatBotScreen');
  };

  return (
    <StarBackground>
      <View style={styles.screenContainer}>
        {/* Header with Crescent Moon */}
        <View style={styles.headerContainer}>
          <LinearGradient
            colors={[colors.gold, colors.lightGold]}
            style={styles.headerGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.greetingRow}>
              <Ionicons name="moon" size={28} color={colors.primary} />
              <Text style={styles.greetingText}>Eid Mubarak</Text>
              <Ionicons name="star" size={28} color={colors.primary} />
            </View>
          </LinearGradient>
        </View>

        {/* Goat Image */}
        <View style={styles.animationContainer}>
          <Image
            style={styles.goatImage}
            source={require('../assets/Splash.png')}
            resizeMode="contain"
          />
        </View>

        {/* Countdown Timer */}
        <CountdownTimer />

        {/* Subtitle */}
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Wishing Eid to you and your family  Eid Mubarak 🫶🏻💖🌚
        </Text>

        {/* Chatbot Button */}
        <TouchableOpacity style={styles.chatBotButton} onPress={handleChatBotPress}>
          <LinearGradient
            colors={[colors.emerald, colors.accent]}
            style={styles.chatBotGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="chatbubbles" size={30} color={colors.white} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </StarBackground>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  headerContainer: {
    marginBottom: 30,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  headerGradient: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginHorizontal: 10,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  animationContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  goatImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    borderRadius:20
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 30,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  timerCard: {
    borderRadius: 15,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.gold,
    elevation: 5,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  timerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 15,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(74, 124, 89, 0.1)',
    borderRadius: 10,
    padding: 10,
    minWidth: 70,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  timerSeparator: {
    paddingHorizontal: 5,
  },
  timerValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
  },
  timerLabel: {
    fontSize: 12,
    color: colors.accent,
    marginTop: 5,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  eidMessage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.emerald,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  chatBotButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    borderRadius: 50,
    elevation: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  chatBotGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;