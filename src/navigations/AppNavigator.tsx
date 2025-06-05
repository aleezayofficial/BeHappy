import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignupScreen from '../Screens/SignupScreen';
import SigninScreen from '../Screens/SigninScreen';
import SplashScreen from '../Screens/SplashScreen';
import ForgotPasswordScreen from '../Screens/ForgotPasswordScreen';
import OtpVerificationScreen from '../Screens/OtpVerificationScreen';
import ResetPasswordScreen from '../Screens/ResetPasswordScreen';
import TabNavigator from './TabNavigator';
import ChatScreen from '../Screens/ChatScreen';


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="splash">
      {/* Screens with no header */}
      <Stack.Screen 
        name="splash" 
        component={SplashScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Signup" 
        component={SignupScreen} 
        options={{headerShown:true,headerTitle:"",headerBackTitleVisible: false,headerShadowVisible: false,headerStyle:{backgroundColor:'#fff'}}}
      />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen}  options={{headerShown:true,headerBackTitleVisible: false,headerTitle:"",headerShadowVisible: false,headerStyle:{backgroundColor:'#fff'}}}/>
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} options={{headerShown:true,headerBackTitleVisible: false,headerTitle:"",headerShadowVisible: false,headerStyle:{backgroundColor:'#fff'}}} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} options={{headerShown:true,headerBackTitleVisible: false,headerTitle:"",headerShadowVisible: false,headerStyle:{backgroundColor:'#fff'}}} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} 
        options={{ headerShown: false }}

       />
      
      <Stack.Screen 
        name="Signin" 
        component={SigninScreen} 
         options={{
          headerShown: true,
          headerTitle: '', // Empty title
          headerBackTitleVisible: false, // Hide back text (iOS)
          headerShadowVisible: false, // Remove header shadow
          headerStyle: {
            backgroundColor: '#fff', // Set your background color
          },
        }}
      />
      {/* Home screen with back arrow only (no title) */}
      <Stack.Screen 
        name="Tab" 
        component={TabNavigator} 
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}