import React from 'react';
import {ScrollView} from 'react-native';
import {ProductCard} from '../components/ProductCard';
import {Screen, SectionTitle} from '../components/ui';
import {products, Product} from '../data/demoData';

export function WishlistScreen({openProduct}: {openProduct: (product: Product) => void}) {
  const saved = [products[0], products[1], products[4]];

  return (
    <Screen title="Wishlist">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Saved items" action={`${saved.length} items`} />
        {saved.map(product => (
          <ProductCard key={product.id} product={product} onPress={() => openProduct(product)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
