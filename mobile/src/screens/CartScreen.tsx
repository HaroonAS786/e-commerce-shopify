import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, PriceRow, Screen, SectionTitle} from '../components/ui';
import {ScreenName, selectedProduct} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function CartScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Cart">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Items" action="1 item" />
        <Card>
          <View style={styles.row}>
            <View style={[styles.thumb, {backgroundColor: selectedProduct.accent}]}>
              <Text style={styles.thumbText}>{selectedProduct.title.slice(0, 1)}</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.title}>{selectedProduct.title}</Text>
              <Text style={styles.meta}>{selectedProduct.brand} | Qty 1</Text>
              <Text style={styles.price}>{selectedProduct.price}</Text>
            </View>
          </View>
        </Card>
        <Card>
          <PriceRow label="Subtotal" value="$148.00" />
          <PriceRow label="Shipping" value="$0.00" />
          <PriceRow label="Estimated tax" value="$12.21" />
          <PriceRow label="Total" value="$160.21" strong />
        </Card>
        <Button label="Checkout" onPress={() => navigate('checkout')} />
        <Button label="Continue shopping" onPress={() => navigate('listing')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  thumb: {
    alignItems: 'center',
    borderRadius: 8,
    height: 78,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 78,
  },
  thumbText: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  price: {
    color: colors.blue,
    fontWeight: '900',
    marginTop: spacing.sm,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
