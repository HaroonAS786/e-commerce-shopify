import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/ui';
import {colors, spacing} from '../theme/theme';

export function SplashScreen({onDone}: {onDone: () => void}) {
  useEffect(() => {
    const timer = setTimeout(onDone, 900);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <View style={styles.screen}>
      <View style={styles.mark}>
        <Text style={styles.markText}>N</Text>
      </View>
      <Text style={styles.title}>Northline Store</Text>
      <Text style={styles.subtitle}>
        A Shopify-style mobile storefront for retail, DTC, fashion, beauty, electronics, grocery, and online brands.
      </Text>
      <Button label="Start shopping" onPress={onDone} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.ink,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  mark: {
    alignItems: 'center',
    backgroundColor: colors.blue,
    borderRadius: 8,
    height: 72,
    justifyContent: 'center',
    marginBottom: spacing.lg,
    width: 72,
  },
  markText: {
    color: colors.surface,
    fontSize: 34,
    fontWeight: '900',
  },
  title: {
    color: colors.surface,
    fontSize: 38,
    fontWeight: '900',
  },
  subtitle: {
    color: '#D8E2FF',
    fontSize: 16,
    lineHeight: 24,
    marginTop: spacing.md,
  },
  button: {
    marginTop: spacing.xl,
  },
});
