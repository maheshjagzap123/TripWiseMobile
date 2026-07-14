import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { TextField } from '../components/TextField';
import { Button } from '../components/Button';
import { Snackbar, SnackbarType } from '../components/Snackbar';
import { createTrip } from '../services/trips';
import { webScrollViewStyle, webScrollContentStyle } from '../utils/webStyles';
import { Alert } from '../utils/webAlert';

interface CreateTripScreenProps {
  onBack: () => void;
  onCreated: () => void;
}

export const CreateTripScreen: React.FC<CreateTripScreenProps> = ({ onBack, onCreated }) => {
  const { theme, isDark } = useTheme();
  const c = theme.colors;

  const [tripName, setTripName] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Snackbar state
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState<SnackbarType>('success');

  const showSnackbar = (message: string, type: SnackbarType) => {
    setSnackbarMessage(message);
    setSnackbarType(type);
    setSnackbarVisible(true);
  };

  const handleCreate = async () => {
    if (!tripName.trim()) {
      if (Platform.OS === 'web') {
        showSnackbar('Trip name is required', 'error');
      } else {
        Alert.alert('Validation', 'Trip name is required');
      }
      return;
    }
    if (!destination.trim()) {
      if (Platform.OS === 'web') {
        showSnackbar('Destination is required', 'error');
      } else {
        Alert.alert('Validation', 'Destination is required');
      }
      return;
    }

    setLoading(true);
    try {
      console.log('Creating trip with data:', {
        tripName: tripName.trim(),
        destination: destination.trim(),
        startDate: startDate || new Date().toISOString(),
        endDate: endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      });
      
      await createTrip({
        tripName: tripName.trim(),
        destination: destination.trim(),
        startDate: startDate || new Date().toISOString(),
        endDate: endDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      });
      
      if (Platform.OS === 'web') {
        showSnackbar('Trip created successfully!', 'success');
        setTimeout(() => {
          onCreated();
        }, 1500);
      } else {
        Alert.alert('Success', 'Trip created successfully!', [
          { text: 'OK', onPress: onCreated },
        ]);
      }
    } catch (err: any) {
      console.error('Create trip error:', err);
      if (Platform.OS === 'web') {
        showSnackbar(err.message || 'Failed to create trip', 'error');
      } else {
        Alert.alert('Error', err.message || 'Failed to create trip');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: c.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ArrowLeft size={24} color={c.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: c.text, fontFamily: theme.typography.fontFamily.bold }]}>
          Create Trip
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        contentContainerStyle={[styles.content, webScrollContentStyle]} 
        style={webScrollViewStyle}
        keyboardShouldPersistTaps="handled"
      >
        <TextField
          label="Trip Name"
          placeholder="e.g. Goa Beach Trip"
          value={tripName}
          onChangeText={setTripName}
        />
        <TextField
          label="Destination"
          placeholder="e.g. Goa, India"
          value={destination}
          onChangeText={setDestination}
        />
        <TextField
          label="Start Date (YYYY-MM-DD)"
          placeholder="2025-08-01"
          value={startDate}
          onChangeText={setStartDate}
        />
        <TextField
          label="End Date (YYYY-MM-DD)"
          placeholder="2025-08-05"
          value={endDate}
          onChangeText={setEndDate}
        />

        <View style={{ height: 24 }} />

        <Button
          title="Create Trip"
          onPress={handleCreate}
          loading={loading}
          disabled={loading}
        />
      </ScrollView>

      {/* Snackbar for feedback */}
      <Snackbar
        visible={snackbarVisible}
        message={snackbarMessage}
        type={snackbarType}
        onDismiss={() => setSnackbarVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 18 },
  content: { padding: 20, paddingBottom: 40 },
});
