import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

// Color scheme matching your theme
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
};

const ChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: 'Eid Mubarak! How can I help you today?', 
      isUser: false, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  const callPythonBackend = async (question) => {
    try {
      const response = await fetch('https://ocilab-eid-chat.hf.space/ask', {
        method: 'POST', // Your backend expects POST
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ question }), // Match the curl format
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.answer || "No response from server";
    } catch (error) {
      console.error('Error calling backend:', error);
      
      // Improved error messages
      if (error.message.includes('Network request failed')) {
        return "Network error: Please check your internet connection.";
      } else if (error.message.includes('HTTP error')) {
        return `Server error: ${error.message}`;
      } else {
        return `Error: ${error.message}`;
      }
    }
  };

  const handleSend = async () => {
    if (inputText.trim() === '') return;

    // Add user message
    const newUserMessage = {
      id: Date.now(),
      text: inputText,
      isUser: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      const botResponse = await callPythonBackend(currentInput);
      
      const newBotMessage = {
        id: Date.now() + 1,
        text: botResponse,
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, newBotMessage]);
    } catch (error) {
      console.error('Error getting bot response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I encountered an error. Please try again.",
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // ... (rest of your JSX remains unchanged)
  return (
    <LinearGradient
      colors={[colors.gradientStart, colors.gradientEnd, colors.dark]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Chat Header */}
      <LinearGradient
        colors={[colors.gold, colors.lightGold]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Eid Assistant</Text>
        <Ionicons name="sparkles" size={24} color={colors.primary} style={styles.headerIcon} />
      </LinearGradient>

      {/* Messages Area */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={styles.messagesContainer}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((message) => (
          <View 
            key={message.id} 
            style={[
              styles.messageBubble,
              message.isUser ? styles.userBubble : styles.botBubble
            ]}
          >
            <Text style={[
              styles.messageText,
              message.isUser ? styles.userText : styles.botText
            ]}>
              {message.text}
            </Text>
            <Text style={[
              styles.timeText,
              message.isUser ? styles.userTime : styles.botTime
            ]}>
              {message.time}
            </Text>
          </View>
        ))}
        {isLoading && (
          <View style={[styles.messageBubble, styles.botBubble]}>
            <ActivityIndicator size="small" color={colors.accent} />
            <Text style={[styles.messageText, styles.botText, { marginTop: 5 }]}>
            ...
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type your message..."
          placeholderTextColor={colors.accent}
          multiline
        />
        <TouchableOpacity 
          onPress={handleSend} 
          style={styles.sendButton}
          disabled={inputText.trim() === '' || isLoading}
        >
          <LinearGradient
            colors={[colors.emerald, colors.accent]}
            style={styles.sendGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons 
              name="send" 
              size={20} 
              color={colors.white} 
            />
          </LinearGradient>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

// ... (keep your existing styles unchanged)
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 5,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  headerIcon: {
    marginLeft: 10,
  },
  messagesContainer: {
    padding: 15,
    paddingBottom: 80,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderBottomLeftRadius: 5,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.emerald,
    borderBottomRightRadius: 5,
  },
  messageText: {
    fontSize: 16,
    fontFamily: Platform.OS === 'ios' ? 'Helvetica' : 'sans-serif',
  },
  botText: {
    color: colors.dark,
  },
  userText: {
    color: colors.white,
  },
  timeText: {
    fontSize: 10,
    marginTop: 5,
    textAlign: 'right',
  },
  botTime: {
    color: colors.accent,
  },
  userTime: {
    color: colors.lightGold,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: colors.shadow,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: colors.accent,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    marginRight: 10,
    color: colors.dark,
    backgroundColor: colors.cream,
  },
  sendButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  sendGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;