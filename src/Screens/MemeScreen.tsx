import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Linking,
  Image,
  TextInput,
  ScrollView,
  Modal,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import Video from 'react-native-video';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import Share from 'react-native-share';
import Sound from 'react-native-sound';

// Initialize sound library
Sound.setCategory('Playback');

// Color scheme remains the same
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

// Remove default audio tracks for now - only use device audio
const defaultAudios = [];

const MemeScreen = ({navigation}:any) => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAudio, setSelectedAudio] = useState(null);
  const [caption, setCaption] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const viewShotRef = useRef(null);

  

 

  // Select video from gallery WITHOUT permission check
  const selectVideo = async () => {
    const options = {
      mediaType: 'video',
      quality: 0.8,
      videoQuality: 'medium',
      includeBase64: false,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled video selection');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
        Alert.alert('Error', 'Failed to select video: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]) {
        setSelectedVideo(response.assets[0]);
        console.log('Video selected successfully');
      }
    });
  };

  // Record video WITHOUT permission check
  const recordVideo = async () => {
    const options = {
      mediaType: 'video',
      quality: 0.8,
      videoQuality: 'medium',
      durationLimit: 60, // 60 seconds limit
      includeBase64: false,
    };

    launchCamera(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled video recording');
      } else if (response.errorMessage) {
        console.log('Camera Error: ', response.errorMessage);
        Alert.alert('Error', 'Failed to record video: ' + response.errorMessage);
      } else if (response.assets && response.assets[0]) {
        setSelectedVideo(response.assets[0]);
        console.log('Video recorded successfully');
      }
    });
  };

  // Share video with proper error handling
  const shareVideo = async () => {
    if (!selectedVideo) {
      Alert.alert('No Video', 'Please select or record a video first');
      return;
    }

    setIsLoading(true);
    try {
      // For video sharing, we should share the actual video file, not a screenshot
      const shareOptions = {
        title: 'Share Eid Video',
        message: caption || 'Eid Mubarak! 🌙✨',
        url: selectedVideo.uri, // Share the actual video
        type: selectedVideo.type || 'video/mp4',
      };

      await Share.open(shareOptions);
      console.log('Video shared successfully');
    } catch (error) {
      if (error.message !== 'User did not share') {
        console.log('Error sharing:', error);
        Alert.alert('Share Error', 'Failed to share video. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Play/pause audio with state management
  const toggleAudio = () => {
    if (selectedAudio?.soundObject) {
      if (isPlaying) {
        selectedAudio.soundObject.pause(() => {
          setIsPlaying(false);
        });
      } else {
        selectedAudio.soundObject.play((success) => {
          if (success) {
            console.log('Audio played successfully');
            setIsPlaying(false); // Reset when audio ends
          } else {
            console.log('Audio playback failed');
            Alert.alert('Playback Error', 'Failed to play audio');
          }
        });
        setIsPlaying(true);
      }
    }
  };

  // Stop audio
  const stopAudio = () => {
    if (selectedAudio?.soundObject) {
      selectedAudio.soundObject.stop(() => {
        setIsPlaying(false);
      });
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (selectedAudio?.soundObject) {
        selectedAudio.soundObject.release();
      }
    };
  }, [selectedAudio]);

  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd, colors.dark]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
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
            <Ionicons name="videocam" size={24} color={colors.primary} />
            <Text style={styles.headerTitle}>Eid Video Creator</Text>
            <Ionicons name="musical-notes" size={24} color={colors.primary} />
          </View>
        </LinearGradient>
      </View>

      <Text style={styles.subtitle}>Create your own Eid videos with custom audio and share!</Text>

      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Video Preview Section */}
        <View style={styles.videoContainer} ref={viewShotRef}>
          {selectedVideo ? (
            <Video
              ref={videoRef}
              source={{ uri: selectedVideo.uri }}
              style={styles.video}
              resizeMode="cover"
              paused={false}
              repeat={true}
              controls={true}
              onLoadStart={() => setIsLoading(true)}
              onLoad={() => setIsLoading(false)}
              onError={(error) => {
                console.log('Video error:', error);
                setIsLoading(false);
                Alert.alert('Video Error', 'Failed to load video. Please try another file.');
              }}
            />
          ) : (
            <View style={styles.placeholderContainer}>
              <Ionicons name="videocam-outline" size={60} color={colors.gold} />
              <Text style={styles.placeholderText}>No video selected</Text>
            </View>
          )}

          {isLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color={colors.gold} />
            </View>
          )}

        </View>

        {/* Audio Controls */}
        {selectedAudio && (
          <View style={styles.audioControlContainer}>
            <TouchableOpacity onPress={toggleAudio} style={styles.audioControlButton}>
              <Ionicons
                name={isPlaying ? 'pause' : 'play'}
                size={24}
                color={colors.white}
              />
              <Text style={styles.audioControlText}>{selectedAudio.title}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={stopAudio}
              style={styles.audioActionButton}
            >
              <Ionicons name="stop" size={20} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                if (selectedAudio.soundObject) {
                  selectedAudio.soundObject.release();
                }
                setSelectedAudio(null);
                setIsPlaying(false);
              }}
              style={styles.removeAudioButton}
            >
              <Ionicons name="close" size={20} color={colors.white} />
            </TouchableOpacity>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity onPress={selectVideo} style={styles.actionButton}>
            <Ionicons name="folder-open" size={24} color={colors.white} />
            <Text style={styles.buttonText}>Choose Video</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={recordVideo} style={styles.actionButton}>
            <Ionicons name="camera" size={24} color={colors.white} />
            <Text style={styles.buttonText}>Record Video</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttonRow}>
        

          <TouchableOpacity 
            onPress={shareVideo} 
            style={[styles.shareButton, !selectedVideo && styles.disabledButton]}
            disabled={!selectedVideo}
          >
            <Ionicons name="share-social" size={24} color={colors.white} />
            <Text style={styles.buttonText}>Share Video</Text>
          </TouchableOpacity>
        </View>

        {/* Caption Input */}
        <TextInput
          style={styles.captionInput}
          placeholder="Add your Eid message..."
          placeholderTextColor={colors.lightText}
          value={caption}
          onChangeText={setCaption}
          multiline
          maxLength={200}
        />
      </ScrollView>

     
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },
  backButton:{
    marginRight: 10,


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
    marginHorizontal: 20,
  },
  headerGradient: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginHorizontal: 10,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.lightText,
    textAlign: 'center',
    marginBottom: 20,
    marginHorizontal: 20,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  contentContainer: {
    paddingBottom: 30,
    alignItems: 'center',
  },
  videoContainer: {
    width: '90%',
    height: 300,
    backgroundColor: colors.dark,
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.gold,
    elevation: 5,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    backgroundColor: colors.secondary,
  },
  placeholderText: {
    color: colors.lightText,
    marginTop: 10,
    fontSize: 16,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 15,
  },
  actionButton: {
    flex: 1,
    backgroundColor: colors.accent,
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  shareButton: {
    flex: 1,
    backgroundColor: colors.emerald,
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  disabledButton: {
    backgroundColor: colors.secondary,
    opacity: 0.6,
  },
  buttonText: {
    color: colors.white,
    marginLeft: 10,
    fontWeight: 'bold',
  },
  captionInput: {
    width: '90%',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    padding: 15,
    color: colors.white,
    marginTop: 10,
    borderWidth: 1,
    borderColor: colors.gold,
    minHeight: 60,
    textAlignVertical: 'top',
  },
  captionContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 10,
    borderRadius: 5,
  },
  captionText: {
    color: colors.white,
    textAlign: 'center',
    fontSize: 16,
  },
  audioControlContainer: {
    width: '90%',
    backgroundColor: colors.primary,
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  audioControlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  audioControlText: {
    color: colors.white,
    marginLeft: 10,
    flex: 1,
  },
  audioActionButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  removeAudioButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 20,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  audioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardGradient1,
  },
  audioTitle: {
    marginLeft: 10,
    color: colors.dark,
    fontSize: 16,
  },
  closeModalButton: {
    marginTop: 20,
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  closeModalText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  noDefaultAudioContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noDefaultAudioText: {
    color: colors.dark,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default MemeScreen;