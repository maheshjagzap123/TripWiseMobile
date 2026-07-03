import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Button } from './Button';

interface ConfirmationDialogProps {
  visible: boolean;
  title: string;
  message: string;
  confirmTitle?: string;
  cancelTitle?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDanger?: boolean;
}

export const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  visible,
  title,
  message,
  confirmTitle = 'Confirm',
  cancelTitle = 'Cancel',
  onConfirm,
  onCancel,
  isDanger = false,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={[styles.overlay, { backgroundColor: c.overlay }]}>
        <View
          style={[
            styles.container,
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
              styles.title,
              {
                color: c.text,
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: theme.typography.sizes.lg,
              },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              styles.message,
              {
                color: c.textSecondary,
                fontFamily: theme.typography.fontFamily.regular,
                fontSize: theme.typography.sizes.md,
              },
            ]}
          >
            {message}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onCancel}
              style={styles.cancelButton}
            >
              <Text
                style={{
                  color: c.textSecondary,
                  fontFamily: theme.typography.fontFamily.medium,
                  fontSize: theme.typography.sizes.md,
                }}
              >
                {cancelTitle}
              </Text>
            </TouchableOpacity>

            <Button
              title={confirmTitle}
              onPress={onConfirm}
              variant="primary"
              style={[
                styles.confirmButton,
                isDanger ? { backgroundColor: c.danger } : null,
              ]}

            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  container: {
    width: '100%',
    maxWidth: 320,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  title: {
    marginBottom: 8,
  },
  message: {
    marginBottom: 24,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
  },
  cancelButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  confirmButton: {
    height: 44,
    minWidth: 100,
    paddingHorizontal: 16,
  },
});
