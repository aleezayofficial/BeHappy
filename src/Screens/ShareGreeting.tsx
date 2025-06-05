import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  Platform,
  ScrollView,
  Dimensions,
  KeyboardAvoidingView,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import Share from 'react-native-share';
import ViewShot from 'react-native-view-shot';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');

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

const ShareGreeting = ({navigation}:any) => {
  const [name, setName] = useState();
  const [message, setMessage] = useState();
  const [selectedImage, setSelectedImage] = useState(null);
  const cardRef = useRef();

  const handleImagePick = () => {
    console.log('Image picker triggered'); // Debug log
    const options = {
      mediaType: 'photo',
      quality: 0.9,
      maxWidth: 800,
      maxHeight: 800,
      includeBase64: false,
    };

    launchImageLibrary(options, (response) => {
      console.log('Image picker response:', response); // Debug log
      if (response.didCancel) {
        console.log('User cancelled image picker');
        Alert.alert('Cancelled', 'Image selection was cancelled.');
      } else if (response.errorMessage) {
        console.log('Image picker error:', response.errorMessage);
        Alert.alert('Error', `Failed to pick image: ${response.errorMessage}`);
      } else if (response.assets && response.assets[0]) {
        setSelectedImage(response.assets[0].uri);
        console.log('Image selected:', response.assets[0].uri);
      } else {
        Alert.alert('Error', 'No image was selected. Please try again.');
      }
    });
  };

  const captureAndShare = async () => {
    if (!cardRef.current) {
      Alert.alert('Error', 'Card reference not found');
      return;
    }

    try {
      const uri = await cardRef.current.capture();
      const shareOptions = {
        title: 'Eid Mubarak Card',
        message: `Eid Mubarak🫶🏻💖🌚!\n\n${message}\n\nFrom: ${name}`,
        url: uri,
        type: 'image/png',
        failOnCancel: false,
      };
      await Share.open(shareOptions);
    } catch (error) {
      console.log('Share Error:', error);
      Alert.alert('Error', 'Failed to share the card. Please try again.');
    }
  };

  return (
    <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.headerContainer}>
            <LinearGradient
              colors={[colors.gold, colors.lightGold]}
              style={styles.headerGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.headerContent}>
                 <TouchableOpacity onPress={() => navigation.goBack()}>
                                <Ionicons name="arrow-back" size={24} color={colors.primary} style={styles.backButton} />
                              </TouchableOpacity>
                <Ionicons name="moon" size={24} color={colors.primary} />
                <Text style={styles.headerText}>Eid Mubarak Creator</Text>
                <Ionicons name="star" size={24} color={colors.primary} />
              </View>
            </LinearGradient>
          </View>

          <View style={styles.cardContainer}>
            <ViewShot ref={cardRef} options={{ format: 'png', quality: 0.9 }}>
              <View style={styles.card}>
                <View style={styles.borderFrame}>
                  <View style={[styles.corner, styles.topLeft]} />
                  <View style={[styles.corner, styles.topRight]} />
                  <View style={[styles.corner, styles.bottomLeft]} />
                  <View style={[styles.corner, styles.bottomRight]} />
                </View>

                <LinearGradient
                  colors={[colors.cardGradient1, colors.cardGradient2]}
                  style={styles.cardContent}
                >
                  <LinearGradient
                    colors={[colors.emerald, colors.accent]}
                    style={styles.topPattern}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <View style={styles.patternDots}>
                      {[...Array(5)].map((_, i) => (
                        <View key={i} style={styles.dot} />
                      ))}
                    </View>
                  </LinearGradient>

                  <View style={styles.imageSection}>
                    <TouchableOpacity
                      style={styles.imageFrame}
                      onPress={handleImagePick}
                      activeOpacity={0.7}
                    >
                      {selectedImage ? (
                        <Image
                          source={{ uri: selectedImage }}
                          style={styles.cardImage}
                          resizeMode="cover"
                        />
                      ) : (
                        <View style={styles.imagePlaceholder}>
                          <LinearGradient
                            colors={[colors.accent, colors.emerald]}
                            style={styles.placeholderIcon}
                          >
                            <Ionicons name="man" size={40} color={colors.white} />
                          </LinearGradient>
                        </View>
                      )}
                      <View style={styles.imageFrameBorder} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.titleSection}>
                    <View style={styles.titleDeco}>
                      <View style={styles.decoLine} />
                      <View style={styles.titleBox}>
                        <Ionicons name="moon" size={20} color={colors.gold} />
                        <Text style={styles.eidTitle}>EID MUBARAK</Text>
                        <Ionicons name="star" size={20} color={colors.gold} />
                      </View>
                      <View style={styles.decoLine} />
                    </View>
                  </View>

                  <View style={styles.nameSection}>
                    <Text style={styles.fromLabel}>From</Text>
                    <Text style={styles.nameText}>{name}</Text>
                  </View>

                  <View style={styles.messageSection}>
                    <View style={styles.messageBox}>
                      <Text style={styles.messageText}>
    ✨تقبل الله منا ومنكم صالح الأعمال، عيد مبارك علينا وعليكم! 🌙🎉 الله أكبر الله أكبر! ✨

                      </Text>
                    </View>
                  </View>

                  <View style={styles.bottomDeco}>
                    <View style={styles.starPattern}>
                      <Ionicons name="star" size={14} color={colors.gold} />
                      <View style={styles.decoLine} />
                      <Ionicons name="sparkles" size={16} color={colors.gold} />
                      <View style={styles.decoLine} />
                      <Ionicons name="star" size={14} color={colors.gold} />
                    </View>
                  </View>

                  <LinearGradient
                    colors={[colors.emerald, colors.accent]}
                    style={styles.bottomPattern}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <View style={styles.patternDots}>
                      {[...Array(5)].map((_, i) => (
                        <View key={i} style={styles.dot} />
                      ))}
                    </View>
                  </LinearGradient>
                </LinearGradient>
              </View>
            </ViewShot>
          </View>
        </ScrollView>
       <View style={styles.controlPanel}>
  <LinearGradient
    colors={[colors.dark, colors.primary]}
    style={styles.controlBackground}
  >
    {/* Name Input */}
    <View style={styles.inputGroup}>
      <View style={styles.inputContainer}>
        <Ionicons name="person-circle" size={20} color={colors.gold} />
        <TextInput
          style={styles.textInput}
          placeholder="Enter your name"
          placeholderTextColor={colors.lightText}
          value={name}
          onChangeText={setName}
          maxLength={30}
        />
      </View>
    </View>

    {/* Message Input */}
    <View style={styles.inputGroup}>
      <View style={[styles.inputContainer, styles.messageInputContainer]}>
        <Ionicons name="chatbubble-ellipses" size={20} color={colors.gold} />
        <TextInput
          style={[styles.textInput, styles.messageInput]}
          placeholder="Enter your Eid message"
          placeholderTextColor={colors.lightText}
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={150}
          textAlignVertical="top"
        />
      </View>
    </View>

    {/* Action Buttons */}
    <View style={styles.buttonGroup}>
      <TouchableOpacity 
        style={[styles.actionButton, { marginRight: 10 }]} 
        onPress={handleImagePick}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.accent, colors.emerald]}
          style={[styles.buttonGradient, { paddingHorizontal: 25 }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Ionicons name="image" size={20} color={colors.white} />
          <Text style={styles.buttonText}>Add Photo</Text>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.actionButton} 
        onPress={captureAndShare}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.gold, colors.lightGold]}
          style={[styles.buttonGradient, { paddingHorizontal: 25 }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Ionicons name="share-social" size={20} color={colors.primary} />
          <Text style={[styles.buttonText, { color: colors.primary }]}>Share</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  </LinearGradient>
</View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
   backButton: {
    marginRight: 10,
  },
  scrollContainer: {
    paddingBottom: 300,
    paddingTop: 10,
  },
  headerContainer: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 20,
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.primary,
    marginHorizontal: 12,
    textAlign: 'center',
  },
  cardContainer: {
    alignItems: 'center',
    marginHorizontal: 15,
    marginBottom: 20,
  },
  card: {
    width: width - 30,
    height: 500,
    position: 'relative',
  },
  borderFrame: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: colors.gold,
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 20,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 20,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 20,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 20,
  },
  cardContent: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  topPattern: {
    height: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomPattern: {
    height: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternDots: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.white,
    opacity: 0.8,
  },
  imageSection: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  imageFrame: {
    width: 140,
    height: 140,
    borderRadius: 70,
    position: 'relative',
    overflow: 'hidden',
    zIndex: 2, // Ensure touch events are captured
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageFrameBorder: {
    position: 'absolute',
    top: -5,
    left: -5,
    right: -5,
    bottom: -5,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: colors.gold,
    zIndex: 1,
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.cream,
  },
  placeholderIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  placeholderText: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: '500',
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  titleDeco: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  decoLine: {
    flex: 1,
    height: 2,
    backgroundColor: colors.gold,
    marginHorizontal: 10,
  },
  titleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.gold,
    elevation: 3,
  },
  eidTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginHorizontal: 8,
    letterSpacing: 1,
  },
  nameSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  fromLabel: {
    fontSize: 14,
    color: colors.accent,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  nameText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  messageSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
    flex: 1,
    minHeight: 80,
  },
  messageBox: {
    backgroundColor: 'rgba(74, 124, 89, 0.1)',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: colors.accent,
    minHeight: 60,
  },
  messageText: {
    fontSize: 14,
    color: colors.dark,
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '400',
  },
  bottomDeco: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  starPattern: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 2,
    borderTopColor: colors.gold,
  },
  controlBackground: {
    paddingTop: 20,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    paddingHorizontal: 15,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  messageInputContainer: {
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  textInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: colors.white,
    fontWeight: '400',
  },
  messageInput: {
    minHeight: 80,
    maxHeight: 120,
    textAlignVertical: 'top',
    paddingTop: 8,
  },
  
  
 
  
  buttonGroup: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 15,
  paddingHorizontal: 10,
},
actionButton: {
  borderRadius: 25,
  overflow: 'hidden',
  elevation: 5,
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.3,
  shadowRadius: 4,
  flex: 1,
  maxWidth: '48%',
},
buttonGradient: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingVertical: 12,
  borderRadius: 25,
},
buttonText: {
  fontSize: 16,
  fontWeight: 'bold',
  color: colors.white,
  marginLeft: 8,
},
});

export default ShareGreeting;