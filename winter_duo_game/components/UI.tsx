import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '../constants/theme';

export function Title({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return <View style={{ gap: 5 }}><Text style={s.title}>{children}</Text>{subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}</View>;
}
export function Button({ label, onPress, secondary = false, style }: { label: string; onPress: () => void; secondary?: boolean; style?: ViewStyle }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [s.button, secondary && s.secondary, pressed && { opacity: .8, transform: [{ scale: .985 }] }, style]}><Text style={[s.buttonText, secondary && { color: theme.colors.text }]}>{label}</Text></Pressable>;
}
export function Panel({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[s.panel, style]}>{children}</View>;
}
export function Header({ title, back }: { title: string; back?: () => void }) {
  return <View style={s.header}>{back ? <Pressable onPress={back}><Text style={s.back}>‹  Zurück</Text></Pressable> : <Text style={s.eyebrow}>WINTER DUO</Text>}<Text style={s.headerTitle}>{title}</Text></View>;
}
const s = StyleSheet.create({
 title: { color: theme.colors.text, fontSize: 29, fontWeight: '800', letterSpacing: -.6 },
 subtitle: { color: theme.colors.muted, fontSize: 14, lineHeight: 21 },
 button: { minHeight: 54, borderRadius: 18, backgroundColor: theme.colors.ice, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
 secondary: { backgroundColor: theme.colors.panelLight, borderWidth: 1, borderColor: theme.colors.border },
 buttonText: { color: '#092033', fontWeight: '800', fontSize: 15 },
 panel: { backgroundColor: theme.colors.panel, borderRadius: 22, borderWidth: 1, borderColor: theme.colors.border, padding: 18, gap: 10 },
 header: { gap: 8, marginBottom: 4 },
 eyebrow: { color: theme.colors.ice, fontSize: 11, letterSpacing: 2, fontWeight: '800' },
 headerTitle: { color: theme.colors.text, fontSize: 25, fontWeight: '800' },
 back: { color: theme.colors.ice, fontSize: 15, fontWeight: '700' }
});
