import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  SafeAreaView, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Dimensions,
  Image
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import Animated, { 
  FadeInUp, 
  FadeInDown, 
  Layout, 
  useAnimatedStyle, 
  useSharedValue, 
  withSpring,
  withSequence,
  withTiming
} from 'react-native-reanimated';

import InputBox from '@/src/components/InputBox';
import ActionButton from '@/src/components/ActionButton';
import ExtractedCode from '@/src/components/ExtractedCode';
import { extractCode } from '@/src/utils/extractCode';
import { theme } from '@/src/styles/theme';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [message, setMessage] = useState('');
  const [code, setCode] = useState('');
  const headerScale = useSharedValue(1);

  const handleExtract = () => {
    // Animation for feedback
    headerScale.value = withSequence(
      withTiming(1.05, { duration: 100 }),
      withSpring(1)
    );

    const extracted = extractCode(message);
    setCode(extracted);
    
    if (extracted) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const handleCopy = async () => {
    if (code) {
      await Clipboard.setStringAsync(code);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const animatedHeaderStyle = useAnimatedStyle(() => ({
    transform: [{ scale: headerScale.value }]
  }));

  return (
    <SafeAreaView style={styles.container}>
      {/* Decorative Background Glow */}
      <View style={styles.glow} />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View 
            entering={FadeInUp.delay(200).duration(800)}
            style={[styles.header, animatedHeaderStyle]}
          >
            <View style={styles.logoContainer}>
              <Image 
                source={require('@/assets/images/mpesalogo.png')} 
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.title}>Code Extractor</Text>
            <Text style={styles.subtitle}>Copy the full message, we'll do the rest.</Text>
          </Animated.View>

          <Animated.View 
            entering={FadeInDown.delay(400).duration(800)}
            layout={Layout.springify()}
            style={styles.card}
          >
            <InputBox 
              value={message} 
              onChangeText={(text) => {
                setMessage(text);
                if (code) setCode('');
              }} 
            />

            <ActionButton 
              title="Extract Now" 
              onPress={handleExtract} 
            />
          </Animated.View>

          {code ? (
            <Animated.View 
              entering={FadeInUp.springify()}
              layout={Layout.springify()}
              style={styles.resultContainer}
            >
              <ExtractedCode code={code} />
              <ActionButton 
                title="Copy to Clipboard" 
                onPress={handleCopy} 
                variant="outline"
                style={styles.copyButton}
              />
            </Animated.View>
          ) : null}
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Snip! Captured faster than M-Pesa is down. 🦁⚡</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  glow: {
    position: 'absolute',
    top: -100,
    alignSelf: 'center',
    width: width * 0.8,
    height: width * 0.8,
    backgroundColor: theme.colors.primary,
    opacity: 0.08,
    borderRadius: width,
    transform: [{ scaleX: 1.5 }],
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
    flexGrow: 1,
  },
  header: {
    marginBottom: theme.spacing.xxl,
    alignItems: 'center',
    width: '100%',
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    // Fix: Modern boxShadow
    boxShadow: `0 4 10 0 ${theme.colors.primary}33`, // 20% opacity
    elevation: 5,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '900',
    marginBottom: theme.spacing.xs,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: theme.colors.subText,
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
    fontWeight: '500',
  },
  card: {
    width: '100%',
    backgroundColor: 'transparent',
  },
  resultContainer: {
    width: '100%',
    alignItems: 'center',
  },
  copyButton: {
    marginTop: theme.spacing.md,
    borderColor: theme.colors.primary,
  },
  footer: {
    marginTop: 'auto',
    paddingVertical: theme.spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    color: theme.colors.subText,
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
    letterSpacing: 0.5,
    opacity: 0.8,
  },
});
