import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface OtpInputProps {
  length?: number;
  onCodeChanged: (code: string) => void;
  onCodeFilled?: (code: string) => void;
  hasError?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 6,
  onCodeChanged,
  onCodeFilled,
  hasError = false,
}) => {
  const { theme } = useTheme();
  const c = theme.colors;
  
  const [code, setCode] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<TextInput[]>([]);

  // Focus the first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      setTimeout(() => inputRefs.current[0]?.focus(), 150);
    }
  }, []);

  const handleChange = (text: string, index: number) => {
    // Only accept numeric inputs
    const cleanText = text.replace(/[^0-9]/g, '');
    if (cleanText === '') {
      const newCode = [...code];
      newCode[index] = '';
      setCode(newCode);
      onCodeChanged(newCode.join(''));
      return;
    }

    // Handle single digit input
    const char = cleanText.substring(cleanText.length - 1);
    const newCode = [...code];
    newCode[index] = char;
    setCode(newCode);
    
    const codeString = newCode.join('');
    onCodeChanged(codeString);

    if (codeString.length === length) {
      if (onCodeFilled) onCodeFilled(codeString);
    }

    // Auto-advance
    if (index < length - 1 && char !== '') {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (code[index] === '' && index > 0) {
        // Shift focus to previous input and clear it
        const newCode = [...code];
        newCode[index - 1] = '';
        setCode(newCode);
        onCodeChanged(newCode.join(''));
        inputRefs.current[index - 1]?.focus();
      } else {
        const newCode = [...code];
        newCode[index] = '';
        setCode(newCode);
        onCodeChanged(newCode.join(''));
      }
    }
  };

  return (
    <View style={styles.container}>
      {Array(length)
        .fill(0)
        .map((_, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              if (ref) inputRefs.current[index] = ref;
            }}
            value={code[index]}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
            textAlign="center"
            style={[
              styles.input,
              {
                color: c.text,
                backgroundColor: theme.dark ? '#1E293B' : '#F8FAFC',
                borderColor: hasError ? c.danger : code[index] ? c.primary : c.border,
                borderRadius: theme.borderRadius.md,
                fontFamily: theme.typography.fontFamily.bold,
                fontSize: theme.typography.sizes.xl,
              },
            ]}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 4,
    marginVertical: 16,
  },
  input: {
    width: 46,
    height: 56,
    borderWidth: 1.5,
    textAlign: 'center',
  },
});
