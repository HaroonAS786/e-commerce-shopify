import React from 'react';
import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {Button, Card, HorizontalPills, Pill, Screen, SearchInput, SectionTitle} from '../components/ui';
import {categories, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function SearchFilterScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Search & Filter">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchInput placeholder="Search jacket, serum, earbuds" />
        <SectionTitle title="Categories" />
        <HorizontalPills items={categories} selected="Fashion" />
        <SectionTitle title="Price range" />
        <Card>
          <View style={styles.inputs}>
            <TextInput style={styles.input} placeholder="Min" keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Max" keyboardType="numeric" />
          </View>
          <Text style={styles.label}>Availability</Text>
          <View style={styles.row}>
            <Pill label="In stock" selected />
            <Pill label="Sale" />
            <Pill label="Featured" />
          </View>
        </Card>
        <Button label="View products" onPress={() => navigate('listing')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  inputs: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  input: {
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    flex: 1,
    minHeight: 48,
    paddingHorizontal: spacing.md,
  },
  label: {
    color: colors.ink,
    fontWeight: '900',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  row: {
    flexDirection: 'row',
  },
});
