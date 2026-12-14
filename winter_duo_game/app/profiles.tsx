import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Header, Panel, Title, Button } from '../components/UI';
import { useApp } from '../context/AppContext';
import { theme } from '../constants/theme';

export default function Profiles() {
 const { profiles, updateProfile } = useApp();
 return <Screen><Header title="Profile" back={() => router.back()}/><Title subtitle="Zwei Einzelprofile und euer gemeinsamer Spielbereich.">Wer spielt mit?</Title>
 {profiles.map((p,i)=><Panel key={p.id}><Text style={{fontSize:34}}>{p.emoji}</Text><Text style={{color:theme.colors.text,fontWeight:'800'}}>Einzelprofil {i+1}</Text><TextInput value={p.name} onChangeText={v=>updateProfile(p.id,v)} placeholder="Name" placeholderTextColor={theme.colors.muted} style={{color:theme.colors.text,borderBottomWidth:1,borderColor:theme.colors.border,paddingVertical:8,fontSize:16}}/></Panel>)}
 <Panel><Text style={{fontSize:34}}>❄️</Text><Text style={{color:theme.colors.text,fontWeight:'800',fontSize:18}}>Gemeinsames Profil</Text><Text style={{color:theme.colors.muted}}>Eure gemeinsame Spielhistorie, Erfolge und Statistiken erscheinen hier.</Text></Panel>
 <Button label="Zurück zum Menü" onPress={()=>router.replace('/home')}/></Screen>;
}
