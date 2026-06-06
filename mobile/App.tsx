import React, {useCallback, useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native';
import {BottomNav} from './src/components/BottomNav';
import {Product, ScreenName, selectedProduct} from './src/data/demoData';
import {AuthScreen} from './src/screens/AuthScreen';
import {CartScreen} from './src/screens/CartScreen';
import {CheckoutScreen} from './src/screens/CheckoutScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {OrderConfirmationScreen} from './src/screens/OrderConfirmationScreen';
import {OrderHistoryScreen} from './src/screens/OrderHistoryScreen';
import {ProductCategoryScreen} from './src/screens/ProductCategoryScreen';
import {ProductDetailsScreen} from './src/screens/ProductDetailsScreen';
import {ProductListingScreen} from './src/screens/ProductListingScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';
import {SearchFilterScreen} from './src/screens/SearchFilterScreen';
import {SplashScreen} from './src/screens/SplashScreen';
import {WishlistScreen} from './src/screens/WishlistScreen';
import {colors} from './src/theme/theme';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [activeProduct, setActiveProduct] = useState<Product>(selectedProduct);

  const navigate = useCallback((next: ScreenName) => setScreen(next), []);
  const openProduct = useCallback((product: Product) => {
    setActiveProduct(product);
    setScreen('details');
  }, []);

  const content = (() => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onDone={() => navigate('auth')} />;
      case 'auth':
        return <AuthScreen navigate={navigate} />;
      case 'home':
        return <HomeScreen navigate={navigate} openProduct={openProduct} />;
      case 'category':
        return <ProductCategoryScreen openProduct={openProduct} />;
      case 'listing':
        return <ProductListingScreen openProduct={openProduct} />;
      case 'details':
        return <ProductDetailsScreen product={activeProduct} navigate={navigate} />;
      case 'search':
        return <SearchFilterScreen navigate={navigate} />;
      case 'cart':
        return <CartScreen navigate={navigate} />;
      case 'checkout':
        return <CheckoutScreen navigate={navigate} />;
      case 'confirmation':
        return <OrderConfirmationScreen navigate={navigate} />;
      case 'orders':
        return <OrderHistoryScreen navigate={navigate} />;
      case 'wishlist':
        return <WishlistScreen openProduct={openProduct} />;
      case 'profile':
        return <ProfileScreen navigate={navigate} />;
      default:
        return <HomeScreen navigate={navigate} openProduct={openProduct} />;
    }
  })();

  const showNav = !['splash', 'auth', 'details', 'checkout', 'confirmation'].includes(screen);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.app}>{content}</View>
      {showNav ? <BottomNav active={screen} navigate={navigate} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
    flex: 1,
  },
  app: {
    flex: 1,
  },
});
