import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {ProductCard} from '../components/ProductCard';
import {Button, Card, HorizontalPills, Screen, SearchInput, SectionTitle} from '../components/ui';
import {categories, featuredProducts, products, Product, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function HomeScreen({
  navigate,
  openProduct,
}: {
  navigate: (screen: ScreenName) => void;
  openProduct: (product: Product) => void;
}) {
  return (
    <Screen title="Northline" action={<Button label="Cart" onPress={() => navigate('cart')} variant="outline" />}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.banner}>
          <Text style={styles.bannerEyebrow}>New season drop</Text>
          <Text style={styles.bannerTitle}>Modern essentials for sharper everyday buying.</Text>
          <Text style={styles.bannerBody}>
            Product cards, filters, cart flow, Stripe-ready checkout, and post-purchase screens.
          </Text>
          <Button label="Shop featured" onPress={() => navigate('listing')} variant="dark" />
        </Card>
        <SearchInput placeholder="Search products, brands, categories" />
        <HorizontalPills items={categories} selected="Fashion" />
        <SectionTitle title="Featured products" action={`${products.length} items`} />
        {featuredProducts.map(product => (
          <ProductCard key={product.id} product={product} onPress={() => openProduct(product)} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.ink,
  },
  bannerEyebrow: {
    color: '#AFC1FF',
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  bannerTitle: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 34,
  },
  bannerBody: {
    color: '#DCE4F8',
    lineHeight: 22,
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  statRow: {
    flexDirection: 'row',
  },
});
