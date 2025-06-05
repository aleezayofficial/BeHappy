import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Platform, Alert, Clipboard, ScrollView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const colors = {
  primary: '#1a472a',
  secondary: '#2d5a3d',
  accent: '#4a7c59',
  gold: '#d4af37',
  lightGold: '#f4e79d',
  emerald: '#50c878',
  white: '#ffffff',
  dark: '#2c3e50',
  lightText: '#ecf0f1',
  gradientStart: '#1a472a',
  gradientEnd: '#2d5a3d',
  shadow: '#000',
};

const ContactScreen = ({navigation}:any) => {
  const handleCall = (phoneNumber:string) => {
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    Linking.openURL(`tel:${cleanedNumber}`);
  };

  const handleWhatsApp = (phoneNumber:string) => {
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    const url = `whatsapp://send?text=Eid Mubarak!&phone=${cleanedNumber}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('WhatsApp is not installed');
    });
  };

  const handleEmail = () => {
    Linking.openURL('mailto:eidgreetings@example.com?subject=Eid Greetings&body=Eid Mubarak!');
  };

  const copyToClipboard = (text:string) => {
    Clipboard.setString(text);
    Alert.alert('Copied!', `${text} copied to clipboard`);
  };

  const openPlayStore = () => {
    // Replace with your actual Play Store link when published
    Linking.openURL('https://play.google.com/store/apps/details?id=com.yourapp.package');
  };

  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd, colors.dark]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Updated Header */}
      <View style={styles.headerContainer}>
        <LinearGradient
          colors={[colors.gold, colors.lightGold]}
          style={styles.headerGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color={colors.primary} style={styles.backButton} />
            </TouchableOpacity>
            <Text style={styles.header}>Contact & About</Text>
            <Ionicons name="star" size={24} color={colors.primary} />
          </View>
        </LinearGradient>
      </View>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Phone Contact */}
        <TouchableOpacity 
          style={styles.contactItem}
          onPress={() => handleCall('+923358072624')}
        >
          <LinearGradient
            colors={[colors.emerald, colors.accent]}
            style={styles.iconCircle}
          >
            <Ionicons name="call" size={22} color="white" />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.contactLabel}>Call Us</Text>
            <Text style={styles.contactText}>+92 3358072624</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.lightText} />
        </TouchableOpacity>
        
        {/* WhatsApp Contact */}
        <TouchableOpacity 
          style={styles.contactItem}
          onPress={() => handleWhatsApp('+923255938122')}
        >
          <LinearGradient
            colors={['#25D366', '#128C7E']}
            style={styles.iconCircle}
          >
            <Ionicons name="logo-whatsapp" size={22} color="white" />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.contactLabel}>WhatsApp Us</Text>
            <Text style={styles.contactText}>+92 3255938122</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.lightText} />
        </TouchableOpacity>
        
        {/* Email Contact */}
        <TouchableOpacity 
          style={styles.contactItem}
          onPress={handleEmail}
        >
          <LinearGradient
            colors={[colors.secondary, colors.primary]}
            style={styles.iconCircle}
          >
            <Ionicons name="mail" size={22} color="white" />
          </LinearGradient>
          <View style={styles.textContainer}>
            <Text style={styles.contactLabel}>Email Us</Text>
            <Text style={styles.contactText}>shehzadali.6714349@gmail.com</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.lightText} />
        </TouchableOpacity>
        
        {/* Account Details */}
        <View style={[styles.contactItem, styles.accountContainer]}>
          <LinearGradient
            colors={[colors.gold, colors.lightGold]}
            style={styles.iconCircle}
          >
            <Ionicons name="wallet" size={22} color={colors.primary} />
          </LinearGradient>
          <View style={styles.accountDetails}>
            <Text style={styles.sectionTitle}>Eidi Account Details</Text>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account Title:</Text>
              <TouchableOpacity onPress={() => copyToClipboard('Shehzad')}>
                <Text style={styles.detailValue}>Shehzad</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Account Number:</Text>
              <TouchableOpacity onPress={() => copyToClipboard('3255938122')}>
                <Text style={styles.detailValue}>3255938122</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Bank:</Text>
              <TouchableOpacity onPress={() => copyToClipboard('JazzCash')}>
                <Text style={styles.detailValue}>JazzCash</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.noteText}>
           If you’d like, you can also send Eidi to my account and share the screenshot on WhatsApp 🌙✨
            </Text>
          </View>
        </View>
        
        {/* Our Story Section - Improved */}
        <View style={[styles.contactItem, styles.accountContainer, styles.storyContainer]}>
          <LinearGradient
            colors={[colors.primary, colors.secondary]}
            style={styles.iconCircle}
          >
            <Ionicons name="book" size={22} color={colors.lightGold} />
          </LinearGradient>
          <View style={styles.accountDetails}>
            <Text style={styles.sectionTitle}>Our  Journey</Text>
            
            <Text style={styles.storyText}>
                Your support means everything to us!
If you love our app, please rate it and share your suggestions with us on WhatsApp.
We created this app initially just for fun, but now we’re thinking about taking it further.
Should we continue developing it?
What new features or improvements would you like to see?
Do you think we should launch it on the Play Store?
We’d love to hear your thoughts!
            </Text>
            
          
            
           
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    borderRadius: 15,    
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 20,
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    marginRight: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginHorizontal: 10,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 30,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  accountContainer: {
    alignItems: 'flex-start',
  },
  storyContainer: {
    backgroundColor: 'rgba(26, 71, 42, 0.3)',
    borderColor: 'rgba(255, 255, 255, 0.15)',

  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  accountDetails: {
    flex: 1,
  },
  sectionTitle: {
    color: colors.lightText,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    alignItems: 'center',
  },
  detailLabel: {
    color: colors.lightGold,
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  detailValue: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  noteText: {
    color: colors.lightGold,
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 10,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
    textAlign: 'center',
  },
  contactLabel: {
    color: colors.lightText,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 3,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  contactText: {
    color: colors.white,
    fontSize: 14,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  storyText: {
    color: colors.white,
    fontSize: 14,
    marginBottom: 15,
    lineHeight: 20,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  milestoneContainer: {
    marginVertical: 10,
  },
  milestone: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  milestoneText: {
    color: colors.white,
    marginLeft: 8,
    fontSize: 13,
  },
  rateButton: {
    backgroundColor: colors.emerald,
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
    alignSelf: 'center',
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  versionText: {
    color: colors.lightGold,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
});

export default ContactScreen;