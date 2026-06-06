import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Pill, Screen, SectionTitle} from '../components/ui';
import {Product, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function ProductDetailsScreen({
  product,
  navigate,
}: {
  product: Product;
  navigate: (screen: ScreenName) => void;
}) {
  return (
    <Screen title="Product Details">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={[styles.hero, {backgroundColor: product.accent}]}>
          <Text style={styles.heroLetter}>{product.title.slice(0, 1)}</Text>
          <Text style={styles.heroTitle}>{product.title}</Text>
          <Text style={styles.heroBrand}>{product.brand}</Text>
        </Card>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{product.price}</Text>
          {product.compareAt ? <Text style={styles.compare}>{product.compareAt}</Text> : null}
        </View>
        <Text style={styles.description}>{product.description}</Text>
        <SectionTitle title="Tags" />
        <View style={styles.wrap}>
          {product.tags.map(tag => (
            <Pill key={tag} label={tag} />
          ))}
        </View>
        <Button label="Add to cart" onPress={() => navigate('cart')} />
        <Button label="Save to wishlist" onPress={() => navigate('wishlist')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 260,
    justifyContent: 'flex-end',
  },
  heroLetter: {
    color: colors.surface,
    fontSize: 72,
    fontWeight: '900',
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  heroBrand: {
    color: '#EEF4FF',
    marginTop: spacing.xs,
  },
  priceRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  price: {
    color: colors.blue,
    fontSize: 30,
    fontWeight: '900',
    marginRight: spacing.sm,
  },
  compare: {
    color: colors.muted,
    fontSize: 18,
    textDecorationLine: 'line-through',
  },
  description: {
    color: colors.ink,
    lineHeight: 22,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
