import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import { AuthNavigator } from './AuthNavigator';
import { TripDashboardScreen } from '../screens/TripDashboardScreen';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { View, StyleSheet } from 'react-native';

const RootStack = createStackNavigator();

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen name="Main" component={TripDashboardScreen} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
      {/* Overlay loading indicator so NavigationContainer never unmounts during async ops */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <LoadingIndicator message="TripWise is loading..." />
        </View>
      )}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(248, 250, 252, 0.92)',
  },
});
