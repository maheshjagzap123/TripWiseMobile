import { Platform, Alert as RNAlert } from 'react-native';

/**
 * Cross-platform Alert utility
 * Uses React Native Alert on mobile and browser alert/confirm on web
 */
export const Alert = {
  alert: (
    title: string,
    message?: string,
    buttons?: Array<{
      text: string;
      onPress?: () => void;
      style?: 'default' | 'cancel' | 'destructive';
    }>
  ) => {
    if (Platform.OS === 'web') {
      // Web implementation
      const fullMessage = message ? `${title}\n\n${message}` : title;
      
      if (!buttons || buttons.length === 0) {
        window.alert(fullMessage);
        return;
      }

      if (buttons.length === 1) {
        window.alert(fullMessage);
        if (buttons[0].onPress) {
          buttons[0].onPress();
        }
        return;
      }

      // For multiple buttons, use confirm
      const confirmed = window.confirm(fullMessage);
      if (confirmed && buttons[0].onPress) {
        buttons[0].onPress();
      } else if (!confirmed && buttons[1]?.onPress) {
        buttons[1].onPress();
      }
    } else {
      // Mobile implementation
      RNAlert.alert(title, message, buttons as any);
    }
  },
};
