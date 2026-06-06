import React from 'react';
import {ScrollView} from 'react-native';
import {HorizontalPills, Screen, SearchInput, SectionTitle} from '../components/ui';
import {ProductCard} from '../components/ProductCard';
import {categories, products, Product} from '../data/demoData';

export function ProductCategoryScreen({openProduct}: {openProduct: (product: Product) => void}) {
  return (
    <Screen title="Categories">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchInput placeholder="Search by category or product" />
        <HorizontalPills items={categories} selected="Fashion" />
        <SectionTitle title="Fashion picks" />
        {products.filter(product => product.category === 'Fashion').map(product => (
          <ProductCard key={product.id} product={product} onPress={() => openProduct(product)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
