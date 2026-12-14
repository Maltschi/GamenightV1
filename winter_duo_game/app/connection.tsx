import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Button, Header, Panel, Title } from '../components/UI';
import { useApp } from '../context/AppContext';
import { theme } from '../constants/theme';

export default function Connection() {
 const { connected, setConnected } = useApp();
 return <Screen><Header title="Zwei-Geräte-Verbindung" back={()=>router.back()}/><Title subtitle="Die Oberfläche und der Status sind vorbereitet. Die echte Gerätekommunikation folgt später.">Zusammen spielen</Title>
 <Panel><Text style={{fontSize:38}}>📱  ⇄  📱</Text><Text style={{color:theme.colors.text,fontSize:18,fontWeight:'800'}}>Gerätestatus</Text><Text style={{color:theme.colors.muted}}>Status: {connected?'Verbunden (Demo)':'Noch nicht verbunden'}</Text><View style={{backgroundColor:theme.colors.panelLight,padding:14,borderRadius:14}}><Text style={{color:theme.colors.ice,fontWeight:'800'}}>VERBINDUNGSCODE</Text><Text style={{color:theme.colors.text,fontSize:26,fontWeight:'900',letterSpacing:5}}>WINTER-••••</Text><Text style={{color:theme.colors.muted,fontSize:12}}>Demo-Code – noch keine echte Übertragung.</Text></View><Button label={connected?'Demo-Verbindung trennen':'Demo-Verbindung simulieren'} onPress={()=>setConnected(!connected)}/></Panel>
 <Panel><Text style={{color:theme.colors.text,fontWeight:'800'}}>Später vorgesehen</Text><Text style={{color:theme.colors.muted}}>QR-Code oder Einladungslink, gemeinsamer Raum, Echtzeit-Spielzustand und Wiederverbindung.</Text></Panel>
 <Button label="Weiter zum Hauptmenü" secondary onPress={()=>router.replace('/home')}/></Screen>;
}
