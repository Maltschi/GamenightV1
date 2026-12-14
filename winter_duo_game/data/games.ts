import type { GameId } from '../types';

export const games: { id: GameId; title: string; subtitle: string; emoji: string; color: string; detail: string }[] = [
  { id: 'picture', title: 'Bilderraten', subtitle: 'Was steckt dahinter?', emoji: '🖼️', color: '#397FB0', detail: 'Erratet gemeinsam oder gegeneinander, was auf einem Bild zu sehen ist.' },
  { id: 'creative', title: 'Kreativ-Challenge', subtitle: 'Ideen unter Zeitdruck', emoji: '🎨', color: '#805FAD', detail: 'Kleine kreative Aufgaben, überraschende Vorgaben und jede Menge Quatsch.' },
  { id: 'quiz', title: 'Wissensquiz', subtitle: 'Wer weiß mehr?', emoji: '🧠', color: '#287E78', detail: 'Testet euer Wissen in abwechslungsreichen Kategorien.' }
];
