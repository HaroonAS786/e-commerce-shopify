import React from 'react';
import {ScrollView} from 'react-native';
import {ProductCard} from '../components/ProductCard';
import {HorizontalPills, Screen, SearchInput, SectionTitle} from '../components/ui';
import {categories, products, Product} from '../data/demoData';

export function ProductListingScreen({openProduct}: {openProduct: (product: Product) => void}) {
  return (
    <Screen title="Shop">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchInput placeholder="Search products" />
        <HorizontalPills items={['All', ...categories, 'Sale', 'In stock']} selected="All" />
        <SectionTitle title={`${products.length} products`} action="Sort" />
        {products.map(product => (
          <ProductCard key={product.id} product={product} onPress={() => openProduct(product)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
