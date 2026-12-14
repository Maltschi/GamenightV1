import React, { useEffect } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { Button, Header, Panel, Title } from '../../components/UI';
import { games } from '../../data/games';
import { useApp } from '../../context/AppContext';
import { theme } from '../../constants/theme';

export default function Result() {
 const {slug,mode}=useLocalSearchParams<{slug:string;mode?:string}>(); const game=games.find(g=>g.id===slug)??games[0]; const {addRound}=useApp();
 useEffect(()=>{addRound();},[]);
 return <Screen><Header title="Ergebnis" back={()=>router.back()}/><Text style={{fontSize:60,textAlign:'center'}}>🏆</Text><Title subtitle={`${game.title} · ${mode??'Freier Modus'}`}>Gut gespielt!</Title><Panel><Text style={{color:theme.colors.text,fontSize:19,fontWeight:'800'}}>Runde abgeschlossen</Text><Text style={{color:theme.colors.muted}}>Punkte und Gewinner werden angezeigt, sobald die Spielmechanik integriert ist.</Text><Text style={{color:theme.colors.ice,fontWeight:'800'}}>ERGEBNIS: DEMO</Text></Panel><Button label="Noch eine Runde" onPress={()=>router.replace(`/round/${game.id}?mode=${encodeURIComponent(mode??'Freier Modus')}`)}/><Button label="Zur Spielauswahl" secondary onPress={()=>router.replace('/home')}/></Screen>;
}
