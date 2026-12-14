import React from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { Button, Header, Panel, Title } from '../../components/UI';
import { games } from '../../data/games';
import { theme } from '../../constants/theme';

export default function Round() {
 const {slug,mode}=useLocalSearchParams<{slug:string;mode?:string}>(); const game=games.find(g=>g.id===slug)??games[0];
 return <Screen><Header title="Spielrunde" back={()=>router.back()}/><Title subtitle={`${game.title} · ${mode??'Freier Modus'}`}>Runde 1</Title><Panel style={{alignItems:'center',paddingVertical:35}}><Text style={{fontSize:58}}>{game.emoji}</Text><Text style={{color:theme.colors.text,fontSize:20,fontWeight:'800'}}>Hier beginnt euer Spiel.</Text><Text style={{color:theme.colors.muted,textAlign:'center'}}>Die Runde ist aktuell ein Platzhalter. Aufgaben, Timer und Punkte werden später ergänzt.</Text></Panel><Button label="Runde abschließen" onPress={()=>router.replace(`/result/${game.id}?mode=${encodeURIComponent(mode??'Freier Modus')}`)}/><Button label="Zurück zum Modus" secondary onPress={()=>router.back()}/></Screen>;
}
