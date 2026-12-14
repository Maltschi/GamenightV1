import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Header, Panel, Title, Button } from '../components/UI';
import { useApp } from '../context/AppContext';
import { theme } from '../constants/theme';

export default function Stats() {
 const { roundsPlayed, profiles } = useApp();
 return <Screen><Header title="Statistiken" back={()=>router.back()}/><Title subtitle="Eure bisherigen gemeinsamen Spielmomente.">Spielübersicht</Title>
 <View style={{flexDirection:'row',gap:12}}><Panel style={{flex:1}}><Text style={{color:theme.colors.muted}}>Runden</Text><Text style={{color:theme.colors.text,fontSize:34,fontWeight:'900'}}>{roundsPlayed}</Text></Panel><Panel style={{flex:1}}><Text style={{color:theme.colors.muted}}>Profile</Text><Text style={{color:theme.colors.text,fontSize:34,fontWeight:'900'}}>2</Text></Panel></View>
 <Panel><Text style={{color:theme.colors.text,fontSize:17,fontWeight:'800'}}>Spielerübersicht</Text>{profiles.map(p=><Text key={p.id} style={{color:theme.colors.muted,fontSize:15}}>{p.emoji}  {p.name} · Noch keine Wertung</Text>)}</Panel>
 <Panel><Text style={{color:theme.colors.text,fontWeight:'800'}}>Bestleistungen</Text><Text style={{color:theme.colors.muted}}>Hier erscheinen später Siege, Punktestände und Lieblingskategorien.</Text></Panel>
 <Button label="Zum Hauptmenü" onPress={()=>router.replace('/home')}/></Screen>;
}
