import React from 'react';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import { Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { Button, Header, Panel, Title } from '../../components/UI';
import { games } from '../../data/games';
import { theme } from '../../constants/theme';

export default function GameDetail() {
 const { slug } = useLocalSearchParams<{slug:string}>();
 const game = games.find(g=>g.id===slug) ?? games[0];
 return <Screen><Stack.Screen options={{title:game.title}}/><Header title={game.title} back={()=>router.back()}/><Text style={{fontSize:58}}>{game.emoji}</Text><Title subtitle={game.subtitle}>{game.title}</Title><Panel><Text style={{color:theme.colors.muted,lineHeight:22}}>{game.detail}</Text><Text style={{color:theme.colors.ice,fontWeight:'800'}}>SPIELPLATZHALTER</Text><Text style={{color:theme.colors.muted}}>Die eigentliche Spielmechanik wird in einem späteren Schritt ergänzt.</Text></Panel><Button label="Spielmodus auswählen" onPress={()=>router.push(`/mode/${game.id}`)}/><Button label="Zurück zum Menü" secondary onPress={()=>router.replace('/home')}/></Screen>;
}
