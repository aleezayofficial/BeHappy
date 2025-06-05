import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { API_URL } from '@env';

const SignupScreen = ({ navigation }: any) => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleChange = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const validateForm = () => {
    const { name, email, password } = form;
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return false;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Invalid email format');
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
  if (!validateForm()) return;

  setLoading(true);
  try {
    const response = await fetch(`${API_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    });

    if (response.status === 201 || response.status === 200) {
      Alert.alert('Success', 'Account created successfully');
      navigation.navigate('Signin');
    } else if (response.status === 409) {
      Alert.alert('Error', 'Email already in use.');
    } else {
      const errorData = await response.json();
      Alert.alert('Error', errorData.message || 'Signup failed. Please try again.');
    }
  } catch (error: any) {
    Alert.alert('Error', error.message || 'Signup failed. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const handleFocus = (key: string) => setFocusedInput(key);
  const handleBlur = () => setFocusedInput(null);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Sign Up</Text>

      {['name', 'email', 'password'].map(field => (
        <View style={styles.inputContainer} key={field}>
          {(focusedInput === field || form[field as keyof typeof form]) && (
            <Text style={styles.placeholderText}>
              {field === 'name' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)}
            </Text>
          )}
          <TextInput
            style={styles.input}
            placeholder={
              focusedInput !== field ? 
              (field === 'name' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)) : ''
            }
            secureTextEntry={field === 'password'}
            keyboardType={field === 'email' ? 'email-address' : 'default'}
            autoCapitalize={field === 'email' ? 'none' : 'sentences'}
            onChangeText={text => handleChange(field, text)}
            onFocus={() => handleFocus(field)}
            onBlur={handleBlur}
            value={form[field as keyof typeof form]}
          />
        </View>
      ))}

      <TouchableOpacity
        style={[styles.button, loading && styles.disabledButton]}
        onPress={handleSignup}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Creating Account...' : 'Sign Up'}
        </Text>
      </TouchableOpacity>

      <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    // backgroundColor: 'rgba(0, 0, 0, 0.4)',
    backgroundColor: '#222',

  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  placeholderText: {
    position: 'absolute',
    left: 15,
    top: -8,
    fontSize: 12,
    color: 'white',
    // backgroundColor: 'rgba(0,0,0,0.5)',
    backgroundColor: '#222',

    paddingHorizontal: 4,
    zIndex: 1,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: 'white',
    backgroundColor: '#222',
  },
  button: {
    backgroundColor: 'rgba(0, 0, 0, 0.39)',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  disabledButton: {
    backgroundColor: '#84c1ff',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
 footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#666',
    marginRight: 5,
    fontSize: 16,
  },
  footerLink: {
    color: '#4a90e2',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default SignupScreen;
