import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { API_URL } from '@env';

const ResetPasswordScreen = ({ route, navigation }: any) => {
  const { email, otp } = route.params;
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          otp,
          password,
          password_confirmation: confirmPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage = data?.message || 'Failed to reset password. Please try again.';
        throw new Error(errorMessage);
      }

      Alert.alert('Success', 'Password reset successfully');
      navigation.navigate('Signin');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFocus = (field: string) => setFocusedInput(field);
  const handleBlur = () => setFocusedInput(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>Create a new password for your account</Text>
      
      <View style={styles.inputContainer}>
        {(focusedInput === 'password' || password) && (
          <Text style={styles.placeholderText}>New Password</Text>
        )}
        <TextInput
          style={styles.input}
          placeholder={!focusedInput || focusedInput !== 'password' ? "New Password" : ""}
          placeholderTextColor="#666"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          onFocus={() => handleFocus('password')}
          onBlur={handleBlur}
        />
      </View>
      
      <View style={styles.inputContainer}>
        {(focusedInput === 'confirmPassword' || confirmPassword) && (
          <Text style={styles.placeholderText}>Confirm Password</Text>
        )}
        <TextInput
          style={styles.input}
          placeholder={!focusedInput || focusedInput !== 'confirmPassword' ? "Confirm Password" : ""}
          placeholderTextColor="#666"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          onFocus={() => handleFocus('confirmPassword')}
          onBlur={handleBlur}
        />
      </View>
      
      <TouchableOpacity 
        style={[styles.button, loading && styles.disabledButton]} 
        onPress={handleResetPassword}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Resetting...' : 'Reset Password'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>Back to OTP Verification</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#222',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 30,
    textAlign: 'center',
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
    backgroundColor: '#222',
    paddingHorizontal: 5,
    zIndex: 1,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#222',
    color: '#fff',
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
  linkText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default ResetPasswordScreen;