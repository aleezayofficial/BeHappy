import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Platform,
  PermissionsAndroid,
  Alert,
  FlatList,
  TextInput,
  Keyboard,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import Contacts from 'react-native-contacts';
import AsyncStorage from '@react-native-async-storage/async-storage';


// Color scheme matching HomeScreen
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

const CallingScreen = ({ navigation }:any) => {
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadCachedContacts = async () => {
      try {
        const cachedContacts = await AsyncStorage.getItem('@contacts');
        if (cachedContacts) {
          const parsedContacts = JSON.parse(cachedContacts);
          setContacts(parsedContacts);
          setFilteredContacts(parsedContacts);
          setIsLoading(false);
        }
        requestContactsPermission();
      } catch (error) {
        console.log('Error loading cached contacts:', error);
        requestContactsPermission();
      }
    };

    loadCachedContacts();
  }, []);

  useEffect(() => {
    if (!searchQuery || searchQuery.trim() === '') {
      setFilteredContacts(contacts);
    } else {
      const query = searchQuery.trim().toLowerCase();
      const filtered = contacts.filter((contact) => {
        const fullName = `${contact.givenName || ''} ${contact.familyName || ''}`.toLowerCase();
        const phoneNumber = contact.phoneNumbers[0]?.number?.toLowerCase() || '';
        return fullName.includes(query) || phoneNumber.includes(query);
      });
      setFilteredContacts(filtered);
    }
  }, [searchQuery, contacts]);

  const requestContactsPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CONTACTS,
        {
          title: 'Contacts Permission',
          message: 'This app needs access to your contacts to send Eid greetings.',
          buttonPositive: 'OK',
          buttonNegative: 'Cancel',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        loadContacts();
      } else {
        setIsLoading(false);
        Alert.alert(
          'Permission Required',
          'Please enable contacts permission in settings to continue',
          [
            { text: 'Cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      }
    } catch (err) {
      console.warn('Error requesting permission:', err);
      setIsLoading(false);
    }
  };

  const loadContacts = () => {
    Contacts.getAll()
      .then((contacts) => {
        const validContacts = contacts.filter(
          (contact) => contact.phoneNumbers && contact.phoneNumbers.length > 0
        );
        setContacts(validContacts);
        setFilteredContacts(validContacts);
        setIsLoading(false);
        AsyncStorage.setItem('@contacts', JSON.stringify(validContacts)).catch(
          (error) => console.log('Error caching contacts:', error)
        );
      })
      .catch((error) => {
        console.log('Error loading contacts:', error);
        setIsLoading(false);
      });
  };

  const makeCall = (phoneNumber) => {
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    Linking.openURL(`tel:${cleanedNumber}`);
    Keyboard.dismiss();
  };

 const sendSMS = (phoneNumber) => {
  const cleanedNumber = phoneNumber.replace(/\D/g, '');
  Linking.openURL(
    Platform.OS === 'android'
      ? `sms:${cleanedNumber}`         // No ?body=
      : `sms:${cleanedNumber}`         // No &body=
  );
  Keyboard.dismiss();
};


  const sendWhatsApp = (phoneNumber) => {
  const cleanedNumber = phoneNumber.replace(/\D/g, '');
  const url =
    Platform.OS === 'web'
      ? `https://web.whatsapp.com/send?phone=${cleanedNumber}`   // No &text=
      : `whatsapp://send?phone=${cleanedNumber}`                 // No &text=
  Linking.openURL(url).catch(() => {
    Alert.alert('WhatsApp is not installed');
  });
  Keyboard.dismiss();
};


  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd, colors.dark]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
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
              <Text style={styles.header}>Eid Greetings</Text>
              <Ionicons name="star" size={24} color={colors.primary} />
            </View>
          </LinearGradient>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={colors.lightText} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search contacts..."
            placeholderTextColor={colors.lightText}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color={colors.lightText} />
            </TouchableOpacity>
          )}
        </View>

        {isLoading ? (
          <Text style={styles.noContactsText}>Loading your contacts...</Text>
        ) : filteredContacts.length === 0 ? (
          <Text style={styles.noContactsText}>
            {searchQuery ? 'No matching contacts found' : 'No contacts available'}
          </Text>
        ) : (
          <FlatList
            data={filteredContacts}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <LinearGradient
                colors={[colors.cardGradient1, colors.cardGradient2]}
                style={styles.contactCard}
              >
                <View style={styles.contactInfo}>
                  <View style={styles.contactIcon}>
                    <Text style={styles.contactIconText}>
                      {item.givenName?.charAt(0) || ''}{item.familyName?.charAt(0) || ''}
                    </Text>
                  </View>
                  <View style={styles.contactTextContainer}>
                    <Text style={styles.contactName} numberOfLines={1}>
                      {item.givenName} {item.familyName}
                    </Text>
                    <Text style={styles.contactNumber} numberOfLines={1}>
                      {item.phoneNumbers[0]?.number}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.emerald }]}
                    onPress={() => makeCall(item.phoneNumbers[0]?.number)}
                  >
                    <Ionicons name="call" size={18} color={colors.white} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: colors.accent }]}
                    onPress={() => sendSMS(item.phoneNumbers[0]?.number)}
                  >
                    <Ionicons name="chatbox" size={18} color={colors.white} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: '#25D366' }]}
                    onPress={() => sendWhatsApp(item.phoneNumbers[0]?.number)}
                  >
                    <Ionicons name="logo-whatsapp" size={18} color={colors.white} />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            )}
            contentContainerStyle={{ paddingBottom: 20 }}
            keyboardShouldPersistTaps="handled"
          />
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headerContainer: {
    marginBottom: 20,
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    marginRight: 10,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginHorizontal: 10,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: colors.lightText,
    fontSize: 16,
    paddingVertical: 5,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  clearButton: {
    padding: 5,
  },
  noContactsText: {
    color: colors.lightText,
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  contactCard: {
    borderRadius: 15,
    padding: 13,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.gold,
    elevation: 5,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactIconText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactTextContainer: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 2,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  contactNumber: {
    fontSize: 13,
    color: colors.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    marginLeft: 10,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 6,
  },
});

export default CallingScreen;