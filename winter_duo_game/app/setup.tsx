import React from 'react';
import { Text } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '../components/Screen';
import { Button, Header, Panel, Title } from '../components/UI';
import { useApp } from '../context/AppContext';
import { theme } from '../constants/theme';

export default function Setup() {
 const { setDeviceMode } = useApp();
 return <Screen><Header title="Wie spielt ihr?" back={() => router.back()} /><Title subtitle="Ihr könnt jederzeit in den Einstellungen wechseln.">Wählt euer Setup</Title>
 <Panel><Text style={{fontSize:34}}>📱</Text><Text style={{color:theme.colors.text,fontSize:19,fontWeight:'800'}}>Ein Gerät</Text><Text style={{color:theme.colors.muted}}>Ihr spielt abwechselnd auf einem iPhone.</Text><Button label="Ein Gerät verwenden" onPress={() => {setDeviceMode('single'); router.replace('/home');}} /></Panel>
 <Panel><Text style={{fontSize:34}}>📱  ↔  📱</Text><Text style={{color:theme.colors.text,fontSize:19,fontWeight:'800'}}>Zwei Geräte</Text><Text style={{color:theme.colors.muted}}>Vorbereitung für eine spätere Verbindung zwischen zwei iPhones.</Text><Button label="Zwei Geräte vorbereiten" onPress={() => {setDeviceMode('dual'); router.replace('/connection');}} secondary /></Panel>
 </Screen>;
}
