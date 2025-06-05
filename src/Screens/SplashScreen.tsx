import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ImageBackground,
  Dimensions,
} from 'react-native';

const SplashScreen = ({ navigation }: any) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const { width, height } = Dimensions.get('window');

  // Eid-themed color scheme
  const colors = {
    primary: '#1a472a',
    secondary: '#2d5a3d',
    gold: '#d4af37',
    lightGold: '#f4e79d',
    cream: '#f5f5dc',
    white: '#ffffff',
  };

  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    const timeout = setTimeout(() => {
      navigation.replace('Tab');
    }, 3500);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <ImageBackground
      source={require('../assets/Splash.png')} // Add your own Eid background image
      style={styles.background}
      resizeMode="cover"
    >
      <View style={[styles.overlay, { backgroundColor: 'rgba(26, 71, 42, 0.7)' }]} />
      
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Eid Mubarak</Text>
        </View>

        <Text style={styles.arabic}>
          اللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ، لَا إِلٰهَ إِلَّا اللّٰهُ، وَاللّٰهُ أَكْبَرُ، اللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ
          {'\n\n'}
          اللّٰهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلّٰهِ كَثِيرًا، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا
        </Text>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Blessed Eid al-Adha</Text>
        </View>
      </Animated.View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 36,
    color: '#d4af37',
    fontWeight: 'bold',
    fontFamily: 'serif',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  moonCrescent: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#f4e79d',
    backgroundColor: 'transparent',
    position: 'absolute',
    top: 50,
    transform: [{ rotate: '45deg' }],
  },
  arabic: {
    fontSize: 22,
    color: '#f5f5dc',
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 36,
    fontFamily: 'Traditional Arabic',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  footer: {
    marginTop: 40,
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(212, 175, 55, 0.3)',
  },
  footerText: {
    fontSize: 18,
    color: '#f4e79d',
    fontStyle: 'italic',
  },
});

export default SplashScreen;