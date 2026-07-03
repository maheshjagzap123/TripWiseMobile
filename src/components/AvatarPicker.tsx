import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Camera, Check } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';

interface AvatarPickerProps {
  fullName: string;
  value?: string; // Can be letters or selected travel emoji/illustration key
  onValueChange: (val: string) => void;
}

export const AvatarPicker: React.FC<AvatarPickerProps> = ({
  fullName = '',
  value = '',
  onValueChange,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  const [modalVisible, setModalVisible] = useState(false);

  // Emojis representing different travel personality/avatars
  const travelAvatars = [
    { key: '✈️', label: 'Jetsetter' },
    { key: '🎒', label: 'Backpacker' },
    { key: '📸', label: 'Photographer' },
    { key: '🏕️', label: 'Camper' },
    { key: '🏄', label: 'Surfer' },
    { key: '🏔️', label: 'Explorer' },
    { key: '🗺️', label: 'Navigator' },
    { key: '🌴', label: 'Islander' },
  ];

  // Default initials calculation
  const getInitials = () => {
    if (!fullName) return 'TW';
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const currentAvatarText = value || getInitials();
  const isEmoji = travelAvatars.some((a) => a.key === value);

  // Consistent background colors for avatars
  const avatarColors = [
    '#2563EB', // primary blue
    '#06B6D4', // teal
    '#059669', // green
    '#D97706', // amber
    '#DC2626', // red
    '#7C3AED', // purple
  ];

  const getColorIndex = () => {
    if (!fullName) return 0;
    let codeSum = 0;
    for (let i = 0; i < fullName.length; i++) {
      codeSum += fullName.charCodeAt(i);
    }
    return codeSum % avatarColors.length;
  };

  const avatarBg = avatarColors[getColorIndex()];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setModalVisible(true)}
        style={[
          styles.avatarCircle,
          {
            backgroundColor: isEmoji ? (theme.dark ? '#334155' : '#E2E8F0') : avatarBg,
            borderColor: c.border,
            borderWidth: 2,
            shadowColor: c.shadow,
          },
        ]}
      >
        <Text
          style={[
            styles.avatarText,
            {
              fontSize: isEmoji ? 42 : 32,
              fontFamily: theme.typography.fontFamily.bold,
              color: isEmoji ? '#000000' : '#FFFFFF',
            },
          ]}
        >
          {currentAvatarText}
        </Text>

        <View style={[styles.cameraBadge, { backgroundColor: c.primary }]}>
          <Camera size={14} color="#FFFFFF" />
        </View>
      </TouchableOpacity>

      <Text
        style={[
          styles.hintText,
          {
            color: c.textSecondary,
            fontFamily: theme.typography.fontFamily.medium,
            fontSize: theme.typography.sizes.sm,
          },
        ]}
      >
        Tap to personalize avatar
      </Text>

      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.modalOverlay, { backgroundColor: c.overlay }]}
          onPress={() => setModalVisible(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            style={[
              styles.modalContent,
              {
                backgroundColor: c.card,
                borderRadius: theme.borderRadius.xl,
                borderColor: c.border,
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.modalTitle,
                {
                  color: c.text,
                  fontFamily: theme.typography.fontFamily.bold,
                  fontSize: theme.typography.sizes.lg,
                },
              ]}
            >
              Choose Travel Avatar
            </Text>

            <View style={styles.gridContainer}>
              {/* Option 1: Monogram (Initials) */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  onValueChange('');
                  setModalVisible(false);
                }}
                style={[
                  styles.gridItem,
                  {
                    borderColor: value === '' ? c.primary : c.border,
                    backgroundColor: value === '' ? c.transparentBg : 'transparent',
                    borderRadius: theme.borderRadius.md,
                  },
                ]}
              >
                <View
                  style={[
                    styles.miniAvatar,
                    { backgroundColor: avatarBg },
                  ]}
                >
                  <Text style={styles.miniAvatarText}>{getInitials()}</Text>
                </View>
                <Text
                  style={[
                    styles.gridLabel,
                    {
                      color: c.text,
                      fontFamily: value === '' ? theme.typography.fontFamily.bold : theme.typography.fontFamily.regular,
                    },
                  ]}
                >
                  Initials
                </Text>
                {value === '' && (
                  <View style={styles.checkBadge}>
                    <Check size={12} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>

              {/* Option 2..N: Travel Emojis */}
              {travelAvatars.map((item) => {
                const isSelected = value === item.key;
                return (
                  <TouchableOpacity
                    key={item.key}
                    activeOpacity={0.7}
                    onPress={() => {
                      onValueChange(item.key);
                      setModalVisible(false);
                    }}
                    style={[
                      styles.gridItem,
                      {
                        borderColor: isSelected ? c.primary : c.border,
                        backgroundColor: isSelected ? c.transparentBg : 'transparent',
                        borderRadius: theme.borderRadius.md,
                      },
                    ]}
                  >
                    <Text style={styles.emojiDisplay}>{item.key}</Text>
                    <Text
                      style={[
                        styles.gridLabel,
                        {
                          color: c.text,
                          fontFamily: isSelected ? theme.typography.fontFamily.bold : theme.typography.fontFamily.regular,
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && (
                      <View style={styles.checkBadge}>
                        <Check size={12} color="#FFFFFF" />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 16,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  avatarText: {
    textAlign: 'center',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  hintText: {
    marginTop: 10,
    opacity: 0.8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    padding: 20,
    alignItems: 'center',
  },
  modalTitle: {
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  gridItem: {
    width: '47%',
    borderWidth: 1.5,
    padding: 12,
    alignItems: 'center',
    position: 'relative',
    marginBottom: 4,
  },
  miniAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  miniAvatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emojiDisplay: {
    fontSize: 32,
    height: 44,
    textAlign: 'center',
    marginBottom: 8,
  },
  gridLabel: {
    fontSize: 12,
  },
  checkBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
