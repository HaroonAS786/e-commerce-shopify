import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Product} from '../data/demoData';
import {colors, spacing} from '../theme/theme';
import {Card, Pill} from './ui';

export function ProductCard({
  product,
  onPress,
  compact,
}: {
  product: Product;
  onPress: () => void;
  compact?: boolean;
}) {
  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={styles.row}>
          <View style={[styles.image, {backgroundColor: product.accent}]}>
            <Text style={styles.imageText}>{product.title.slice(0, 1)}</Text>
          </View>
          <View style={styles.copy}>
            <Text style={styles.brand}>{product.brand}</Text>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{product.title}</Text>
              <Text style={styles.price}>{product.price}</Text>
            </View>
            {!compact ? (
              <Text style={styles.description} numberOfLines={2}>
                {product.description}
              </Text>
            ) : null}
            <View style={styles.meta}>
              <Text style={styles.stock}>{product.inventory}</Text>
              {product.featured ? <Pill label="Featured" selected /> : null}
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  image: {
    alignItems: 'center',
    borderRadius: 8,
    height: 104,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 104,
  },
  imageText: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  brand: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  titleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.ink,
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    paddingRight: spacing.sm,
  },
  price: {
    color: colors.blue,
    fontWeight: '900',
  },
  description: {
    color: colors.muted,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  meta: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  stock: {
    color: colors.muted,
    fontWeight: '800',
    marginRight: spacing.sm,
  },
});
