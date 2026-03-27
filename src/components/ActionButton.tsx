import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring 
} from 'react-native-reanimated';
import { theme } from '../styles/theme';

interface ActionButtonProps {
  title: string;
  onPress: () => void;
  style?: any;
  variant?: 'primary' | 'outline';
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ActionButton: React.FC<ActionButtonProps> = ({ title, onPress, style, variant = 'primary' }) => {
  const isOutline = variant === 'outline';
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.96);
  };

  const onPressOut = () => {
    scale.value = withSpring(1);
  };
  
  return (
    <AnimatedPressable
      style={[
        styles.button,
        isOutline ? styles.outlineButton : styles.primaryButton,
        animatedStyle,
        style,
      ]}
      android_ripple={{ color: isOutline ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)', borderless: false }}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
    >
      <Text style={[
        styles.text, 
        isOutline ? styles.outlineText : styles.primaryText
      ]}>
        {title}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: theme.spacing.md + 4,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: theme.spacing.md,
    // Fix: Using boxShadow instead of deprecated shadow* props
    boxShadow: `0 4 8 0 ${theme.colors.primary}1A`, // 10% opacity (1A in hex)
    elevation: 3,
  },
  primaryButton: {
    backgroundColor: theme.colors.primary,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
  },
  text: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  primaryText: {
    color: '#FFFFFF',
  },
  outlineText: {
    color: theme.colors.text,
  },
});

export default ActionButton;
