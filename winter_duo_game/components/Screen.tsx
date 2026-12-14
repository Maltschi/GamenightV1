import React from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { theme } from '../constants/theme';

export function Screen({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.root, style]}><StatusBar style="light" /><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>{children}</ScrollView></View>;
}
const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: theme.colors.bg }, content: { padding: 22, paddingTop: 24, paddingBottom: 44, gap: 18 } });
