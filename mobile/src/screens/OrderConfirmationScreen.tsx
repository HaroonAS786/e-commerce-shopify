import React from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';
import {Button, Card, Screen} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function OrderConfirmationScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Order Confirmed">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.hero}>
          <Text style={styles.heroTitle}>Your order is in</Text>
          <Text style={styles.heroText}>ORD-2044 | Processing | Estimated arrival in 3-5 business days</Text>
        </Card>
        <Card>
          <Text style={styles.title}>Next steps</Text>
          <Text style={styles.subtitle}>Payment intent created, inventory reserved, and order history updated.</Text>
        </Card>
        <Button label="View order history" onPress={() => navigate('orders')} />
        <Button label="Keep shopping" onPress={() => navigate('home')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.ink,
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
  },
  heroText: {
    color: '#D8E2FF',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
