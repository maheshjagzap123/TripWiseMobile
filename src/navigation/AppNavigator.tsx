import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import { AuthNavigator } from './AuthNavigator';
import { DashboardScreen } from '../screens/DashboardScreen';
import { CompleteProfileScreen } from '../screens/CompleteProfileScreen';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { View, StyleSheet } from 'react-native';

const RootStack = createStackNavigator();

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { theme } = useAuth() as any; // Safe fallback

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingIndicator message="TripWise is loading..." />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        ) : !user?.fullName ? (
          // Authenticated but profile is incomplete (rare but possible mock fallback)
          <RootStack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
        ) : (
          <RootStack.Screen name="Main" component={DashboardScreen} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});
