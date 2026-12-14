import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Button, Panel, Title } from '../components/UI';
import { games } from '../data/games';
import { theme } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function Home() {
 const { profiles, deviceMode, roundsPlayed } = useApp();
 return <Screen>
  <View style={s.top}><View><Text style={s.eyebrow}>WINTER DUO  ·  HAUPTMENÜ</Text><Title>Schön, dass ihr da seid!</Title></View><Pressable onPress={() => router.push('/profiles')}><Text style={{fontSize:30}}>👤</Text></Pressable></View>
  <Panel><Text style={s.panelTitle}>Euer Spielabend</Text><Text style={s.muted}>{profiles[0].name} {deviceMode === 'dual' ? '· Zwei Geräte' : '· Ein Gerät'} · {roundsPlayed} gespielte Runden</Text><View style={s.actions}><Button label="Profile" onPress={() => router.push('/profiles')} secondary style={{flex:1}}/><Button label="Statistik" onPress={() => router.push('/stats')} secondary style={{flex:1}}/></View></Panel>
  <Title subtitle="Sucht euch etwas aus und startet eine Runde.">Spiele entdecken</Title>
  {games.map((game) => <Pressable key={game.id} onPress={() => router.push(`/game/${game.id}`)} style={({pressed})=>[s.game,{backgroundColor:game.color,opacity:pressed?.88:1}]}>
    <View style={s.gameIcon}><Text style={{fontSize:32}}>{game.emoji}</Text></View><View style={{flex:1,gap:4}}><Text style={s.gameTitle}>{game.title}</Text><Text style={s.gameSub}>{game.subtitle}</Text></View><Text style={s.arrow}>›</Text>
  </Pressable>)}
  <Button label="Einstellungen  ⚙" onPress={() => router.push('/settings')} secondary/>
 </Screen>;
}
const s=StyleSheet.create({top:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},eyebrow:{color:theme.colors.ice,fontSize:10,fontWeight:'900',letterSpacing:1.6,marginBottom:8},panelTitle:{color:theme.colors.text,fontWeight:'800',fontSize:17},muted:{color:theme.colors.muted},actions:{flexDirection:'row',gap:10,marginTop:8},game:{borderRadius:24,padding:18,minHeight:112,flexDirection:'row',alignItems:'center',gap:15},gameIcon:{width:62,height:62,borderRadius:20,backgroundColor:'rgba(255,255,255,.17)',alignItems:'center',justifyContent:'center'},gameTitle:{color:'white',fontSize:20,fontWeight:'900'},gameSub:{color:'rgba(255,255,255,.8)'},arrow:{fontSize:34,color:'white',fontWeight:'300'}});
