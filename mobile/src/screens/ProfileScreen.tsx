import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen, SectionTitle} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function ProfileScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Profile">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>M</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.name}>Mia Carter</Text>
              <Text style={styles.meta}>customer@shop.test</Text>
              <Text style={styles.meta}>Loyalty tier: Silver</Text>
            </View>
          </View>
        </Card>
        <SectionTitle title="Address management" />
        <Card>
          <Text style={styles.itemTitle}>Home</Text>
          <Text style={styles.meta}>410 Commerce Street, Austin, TX 78701</Text>
          <Text style={styles.meta}>United States | +1 555 0148</Text>
        </Card>
        <SectionTitle title="Account" />
        <Card>
          <Text style={styles.item}>Saved payment methods</Text>
          <Text style={styles.item}>Wishlist preferences</Text>
          <Text style={styles.item}>Order notifications</Text>
          <Text style={styles.item}>Returns and support</Text>
        </Card>
        <Button label="Order history" onPress={() => navigate('orders')} />
        <Button label="Wishlist" onPress={() => navigate('wishlist')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.blue,
    borderRadius: 8,
    height: 66,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 66,
  },
  avatarText: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  name: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  itemTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  item: {
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    color: colors.ink,
    fontWeight: '800',
    paddingVertical: spacing.md,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
