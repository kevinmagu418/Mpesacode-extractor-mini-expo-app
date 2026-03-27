import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  withSequence,
  withDelay,
  FadeIn
} from 'react-native-reanimated';
import { theme } from '../styles/theme';

interface ExtractedCodeProps {
  code: string;
}

const ExtractedCode: React.FC<ExtractedCodeProps> = ({ code }) => {
  if (!code) return null;

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const scale = useSharedValue(0.9);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
    translateY.value = withSpring(0, { damping: 12 });
    scale.value = withSpring(1, { damping: 10 });
    glowOpacity.value = withSequence(
      withDelay(300, withTiming(1, { duration: 400 })),
      withTiming(0.4, { duration: 1000 })
    );
    
    return () => {
      opacity.value = 0;
      translateY.value = 20;
      scale.value = 0.9;
      glowOpacity.value = 0;
    };
  }, [code]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value }
    ],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <Animated.View style={[styles.glowBackground, glowStyle]} />
      
      <Text style={styles.label}>Transaction Code</Text>
      <View style={styles.codeWrapper}>
        <Text style={styles.codeText}>{code}</Text>
      </View>
      
      <Animated.View entering={FadeIn.delay(800)} style={styles.badge}>
        <Text style={styles.badgeText}>Verified M-Pesa Code</Text>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: theme.spacing.xl,
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  glowBackground: {
    position: 'absolute',
    width: '120%',
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 100,
    opacity: 0.1,
  },
  label: {
    color: theme.colors.primary,
    fontSize: 13,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 3,
    fontWeight: '800',
  },
  codeWrapper: {
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.spacing.xl,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    width: '100%',
    alignItems: 'center',
    // Modern boxShadow
    boxShadow: `0 10 25 0 ${theme.colors.primary}4D`, // 30% opacity (4D in hex)
    elevation: 8,
  },
  codeText: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
    letterSpacing: 4,
  },
  badge: {
    backgroundColor: theme.colors.primary + '20', 
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: theme.borderRadius.full,
    marginTop: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.primary + '40',
  },
  badgeText: {
    color: theme.colors.primary,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

export default ExtractedCode;
