import React from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';
import {Button, Card, PriceRow, Screen} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function CheckoutScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Checkout">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>Ship to Home</Text>
          <Text style={styles.subtitle}>410 Commerce Street, Austin, TX 78701, United States</Text>
        </Card>
        <Card>
          <Text style={styles.title}>Stripe-ready payment</Text>
          <Text style={styles.subtitle}>
            The backend exposes /payments/create-intent with a mock Stripe-style client secret.
          </Text>
        </Card>
        <Card>
          <PriceRow label="Subtotal" value="$148.00" />
          <PriceRow label="Shipping" value="$0.00" />
          <PriceRow label="Estimated tax" value="$12.21" />
          <PriceRow label="Total" value="$160.21" strong />
        </Card>
        <Button label="Place order" onPress={() => navigate('confirmation')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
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
});
