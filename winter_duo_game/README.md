# Winter Duo – Expo / React Native / TypeScript

Ein modularer Startpunkt für eine gemeinsame iPhone-Spiel-App.

## Starten
1. Node.js (LTS) installieren.
2. Im Projektordner `npm install` ausführen.
3. `npx expo start` starten.
4. Expo Go auf dem iPhone öffnen und den QR-Code scannen.

Für einen iOS-Simulator: `npm run ios` (macOS mit Xcode erforderlich).

## Enthalten
- Willkommensscreen mit animierbarem Winterfenster-Platzhalter
- Setup für ein oder zwei Geräte
- Hauptmenü mit drei Spielkarten
- Einzel- und gemeinsames Profil
- Einstellungen und Statistiken
- Spielmodus → Runde → Ergebnis
- Vorbereiteter Verbindungsbereich für zwei Geräte

## Architektur
- `app/`: Expo-Router-Seiten und Navigation
- `components/`: wiederverwendbare UI-Bausteine
- `context/`: globaler App-Zustand
- `data/`: Spieldefinitionen und Platzhalterdaten
- `constants/`: Design-Tokens
- `types/`: zentrale TypeScript-Typen

Spielelogik, echte Synchronisierung, Backend, Animationen und finale Grafiken sind bewusst als Erweiterungspunkte vorbereitet.
