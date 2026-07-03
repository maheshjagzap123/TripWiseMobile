import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { Button } from './Button';
import { SuccessIllustration } from '../assets/illustrations';

interface SuccessDialogProps {
  visible: boolean;
  title: string;
  message: string;
  buttonTitle: string;
  onButtonPress: () => void;
}

export const SuccessDialog: React.FC<SuccessDialogProps> = ({
  visible,
  title,
  message,
  buttonTitle,
  onButtonPress,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      scaleAnim.setValue(0.8);
      opacityAnim.setValue(0);
    }
  }, [visible, scaleAnim, opacityAnim]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
    >
      <View style={[styles.overlay, { backgroundColor: c.overlay }]}>
        <Animated.View
          style={[
            styles.dialogContainer,
            {
              backgroundColor: c.card,
              borderRadius: theme.borderRadius.xl,
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
              borderColor: c.border,
              borderWidth: 1,
            },
          ]}
        >
          {/* Confetti / Icon */}
          <SuccessIllustration width={120} height={100} />

          <Text
            style={[
              styles.title,
              {
                color: c.text,
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: theme.typography.sizes.xl,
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

          <Button
            title={buttonTitle}
            onPress={onButtonPress}
            style={styles.button}
          />
        </Animated.View>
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
  dialogContainer: {
    width: '100%',
    maxWidth: 340,
    padding: 24,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
  },
  title: {
    marginTop: 16,
    textAlign: 'center',
  },
  message: {
    marginTop: 8,
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    width: '100%',
  },
});
