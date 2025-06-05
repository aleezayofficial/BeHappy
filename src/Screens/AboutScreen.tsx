import React from 'react';
import { View, Text, StyleSheet,  Platform } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../Colors/color';
const AboutScreen = () => (
    <View style={styles.screenContainer}>
      <Text style={[styles.title, { color: colors.accent }]}>About Eid</Text>
      
      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={30} color={colors.info} />
        <Text style={styles.infoText}>
          Eid al-Fitr marks the end of Ramadan, the Islamic holy month of fasting. 
          It's a time of celebration, gratitude, and community.
        </Text>
      </View>
      
      <View style={styles.infoCard}>
        <Ionicons name="heart" size={30} color={colors.secondary} />
        <Text style={styles.infoText}>
          The festival begins with special prayers and is followed by feasting and giving to those in need.
        </Text>
      </View>
    </View>
);
const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.05)', // Subtle background for the image

  },
  title: {
    fontSize: 36, // Slightly larger for emphasis
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif', // Festive font
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(255, 214, 10, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 18,
    marginVertical: 12,
    width: '85%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    color: 'white',
    fontSize: 13,
    marginLeft: 12,
    flex: 1,
    lineHeight: 18,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
});

export default AboutScreen;