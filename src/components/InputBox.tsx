import React, { useState } from 'react';
import { TextInput, StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withTiming,
  interpolateColor,
  useDerivedValue
} from 'react-native-reanimated';
import { theme } from '../styles/theme';

interface InputBoxProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const InputBox: React.FC<InputBoxProps> = ({ value, onChangeText, placeholder = "Paste M-Pesa message..." }) => {
  const [isFocused, setIsFocused] = useState(false);
  
  const focusAnim = useDerivedValue(() => {
    return withTiming(isFocused ? 1 : 0, { duration: 250 });
  });

  const animatedStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(
      focusAnim.value,
      [0, 1],
      [theme.colors.border, theme.colors.primary]
    );

    return {
      borderColor,
      // Note: React Native 0.81+ boxShadow doesn't support easy interpolation of the whole string yet
      // so we use a fallback or simply apply a consistent shadow that feels right
      transform: [{ scale: withTiming(isFocused ? 1.01 : 1, { duration: 200 }) }]
    };
  });

  return (
    <Animated.View style={[styles.container, animatedStyle, isFocused && styles.focusedContainer]}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.subText}
        multiline
        numberOfLines={6}
        textAlignVertical="top"
        selectionColor={theme.colors.primary}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1.5,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    // Modern boxShadow fallback
    boxShadow: `0 2 10 0 rgba(0, 0, 0, 0.3)`,
    elevation: 2,
  },
  focusedContainer: {
    boxShadow: `0 4 15 0 ${theme.colors.primary}33`, // 20% opacity
  },
  input: {
    color: theme.colors.text,
    fontSize: 16,
    minHeight: 140,
    lineHeight: 24,
    fontWeight: '500',
  },
});

export default InputBox;
