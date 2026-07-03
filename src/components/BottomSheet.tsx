import React, { useEffect, useRef } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  SafeAreaView,
  Text,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;

  const slideAnim = useRef(new Animated.Value(300)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 280,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      slideAnim.setValue(300);
      opacityAnim.setValue(0);
    }
  }, [visible, slideAnim, opacityAnim]);

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <TouchableOpacity
        activeOpacity={1}
        style={[styles.overlay, { backgroundColor: c.overlay }]}
        onPress={onClose}
      >
        <Animated.View style={{ flex: 1, opacity: opacityAnim, backgroundColor: 'transparent' }} />
        
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: c.card,
              borderTopLeftRadius: theme.borderRadius.xl,
              borderTopRightRadius: theme.borderRadius.xl,
              transform: [{ translateY: slideAnim }],
              borderTopWidth: 1,
              borderTopColor: c.border,
            },
          ]}
          onStartShouldSetResponder={() => true} // Prevent click through to overlay
        >
          {/* Top Notch / Drag Indicator */}
          <View style={styles.header}>
            <View style={[styles.indicator, { backgroundColor: c.border }]} />
            {title && (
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
            )}
          </View>

          {/* Sheet Body Content */}
          <View style={styles.body}>{children}</View>
          
          <SafeAreaView />
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    maxHeight: '85%',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  indicator: {
    width: 38,
    height: 5,
    borderRadius: 3,
    marginBottom: 8,
  },
  title: {
    marginTop: 4,
    textAlign: 'center',
  },
  body: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
