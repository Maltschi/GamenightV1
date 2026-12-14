import React from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { Button, Header, Panel, Title } from '../../components/UI';
import { games } from '../../data/games';
import { theme } from '../../constants/theme';

export default function Modes() {
 const {slug}=useLocalSearchParams<{slug:string}>(); const game=games.find(g=>g.id===slug)??games[0];
 return <Screen><Header title="Spielmodus" back={()=>router.back()}/><Title subtitle={`Legt fest, wie ihr ${game.title} spielen möchtet.`}>Wie wollt ihr spielen?</Title>
 {['Gemeinsam','Gegeneinander','Abwechselnd'].map((m,i)=><Panel key={m}><Text style={{fontSize:24}}>{['🤝','⚔️','🔁'][i]}</Text><Text style={{color:theme.colors.text,fontWeight:'800',fontSize:18}}>{m}</Text><Text style={{color:theme.colors.muted}}>{['Als Team eine gemeinsame Aufgabe lösen.','Jeder sammelt eigene Punkte.','Ihr seid abwechselnd an der Reihe.'][i]}</Text><Button label="Diesen Modus wählen" onPress={()=>router.push(`/round/${game.id}?mode=${encodeURIComponent(m)}`)}/></Panel>)}
 </Screen>;
}
