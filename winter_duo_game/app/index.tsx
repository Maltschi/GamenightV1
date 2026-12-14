import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Button, Panel } from '../components/UI';
import { theme } from '../constants/theme';

export default function Welcome() {
  return <Screen style={{ justifyContent: 'center' }}>
    <View style={s.window}>
      <View style={s.glass}><Text style={s.snow}>❄   ·   ❅</Text><Text style={s.moon}>☾</Text><Text style={s.forest}>♠   ♠   ♠   ♠</Text><Text style={s.snow2}>❄       ❅      ❄</Text></View>
      <View style={s.sill} />
    </View>
    <Text style={s.brand}>WINTER DUO</Text>
    <Text style={s.head}>Eure kleine{ '\n' }Spielwelt.</Text>
    <Text style={s.copy}>Ein bisschen Wettbewerb, viel Kreativität und gemeinsame Momente.</Text>
    <Panel><Text style={{ color: theme.colors.ice, fontWeight: '800' }}>❄  WINTER EDITION</Text><Text style={{ color: theme.colors.muted, lineHeight: 20 }}>Das Schneefenster ist zunächst ein visueller Platzhalter – später bekommt es echte Schneefall- und Glas-Effekte.</Text></Panel>
    <Button label="Los geht’s  →" onPress={() => router.push('/setup')} />
  </Screen>;
}
const s = StyleSheet.create({
 window: { height: 270, borderRadius: 30, backgroundColor: '#173A58', borderWidth: 9, borderColor: '#B9D8E9', padding: 9, overflow: 'hidden', shadowColor: '#7BCBEE', shadowOpacity: .3, shadowRadius: 28, elevation: 12 },
 glass: { flex: 1, backgroundColor: '#102D49', borderRadius: 18, overflow: 'hidden', alignItems: 'center', justifyContent: 'space-between', padding: 18 },
 snow: { color: '#E7F7FF', fontSize: 27, alignSelf: 'flex-start' }, moon: { color: '#E7F4FA', fontSize: 60 },
 forest: { color: '#071A2C', fontSize: 52, letterSpacing: 5, marginBottom: -22 }, snow2: { color: '#D8F4FF', fontSize: 22, alignSelf: 'flex-end' },
 sill: { height: 12, backgroundColor: '#D4E9F3', marginHorizontal: -8, marginBottom: -8 },
 brand: { color: theme.colors.ice, letterSpacing: 4, fontSize: 12, fontWeight: '900', marginTop: 10 },
 head: { color: theme.colors.text, fontSize: 43, lineHeight: 47, fontWeight: '900', letterSpacing: -1.5 },
 copy: { color: theme.colors.muted, fontSize: 16, lineHeight: 23 }
});
