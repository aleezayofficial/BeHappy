import React from 'react';
import { Platform, StatusBar } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import colors from '../Colors/color';
import HomeScreen from '../Screens/HomeScreen';

import ContactScreen from '../Screens/ContactScreen';
import CallingScreen from '../Screens/CallingScreen';
import ShareGreeting from '../Screens/ShareGreeting';
import MemeScreen from '../Screens/MemeScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.accent,
          tabBarInactiveTintColor: colors.light,
          tabBarStyle: {
            backgroundColor: colors.primary,
            height: Platform.OS === 'ios' ? 85 : 65,
            paddingBottom: Platform.OS === 'ios' ? 20 : 8,
            borderTopWidth: 0,
            elevation: 8,
            shadowColor: colors.accent,
            shadowOpacity: 0.15,
            shadowRadius: 8,
          },
          headerShown: false,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            paddingBottom: 4,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Videos"
          component={MemeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="play-circle" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Cards"
          component={ShareGreeting}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="card" color={color} size={size} />
            ),
          }}
        />
        <Tab.Screen
          name="Calls"
          component={CallingScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="call" color={color} size={size} />
            ),
            
          }}
        />
        <Tab.Screen
          name="Contacts"
          component={ContactScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="people" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </>
  );
};

export default TabNavigator;