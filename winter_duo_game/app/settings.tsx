import React from 'react';
import { Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Button, Header, Panel, Title } from '../components/UI';
import { useApp } from '../context/AppContext';
import { theme } from '../constants/theme';

export default function Settings() {
 const { deviceMode, setDeviceMode } = useApp();
 return <Screen><Header title="Einstellungen" back={()=>router.back()}/><Title>Alles nach eurem Geschmack</Title>
 <Panel><Text style={{color:theme.colors.text,fontWeight:'800',fontSize:17}}>Spielgeräte</Text><Text style={{color:theme.colors.muted}}>Aktuell: {deviceMode==='single'?'Ein Gerät':'Zwei Geräte'}</Text><Button label="Ein Gerät" secondary onPress={()=>setDeviceMode('single')}/><Button label="Zwei Geräte" secondary onPress={()=>{setDeviceMode('dual');router.push('/connection')}}/></Panel>
 <Panel><Text style={{color:theme.colors.text,fontWeight:'800'}}>Darstellung</Text><Text style={{color:theme.colors.muted}}>Winter-Design · Dunkler Modus (Platzhalter)</Text></Panel>
 <Panel><Text style={{color:theme.colors.text,fontWeight:'800'}}>Verbindung & Datenschutz</Text><Text style={{color:theme.colors.muted}}>Die Synchronisierung ist vorbereitet, aber noch nicht mit einem Server verbunden.</Text><Button label="Verbindungsbereich öffnen" secondary onPress={()=>router.push('/connection')}/></Panel>
 <Button label="Hauptmenü" onPress={()=>router.replace('/home')}/></Screen>;
}
