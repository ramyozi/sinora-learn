import type { City } from '../types';

export type CharacterId =
  | 'mei'
  | 'yuan'
  | 'liu'
  | 'wang'
  | 'anna'
  | 'chen'
  | 'xiaoming';

export type CharacterRole =
  | 'mentor'
  | 'friend'
  | 'shopkeeper'
  | 'driver'
  | 'student'
  | 'guide'
  | 'child'
  | 'host';

export type SpeakingStyle = 'formal' | 'casual' | 'regional' | 'simple';

export type CharacterTone =
  | 'primary'
  | 'accent'
  | 'success'
  | 'gold'
  | 'jade'
  | 'muted';

export interface CharacterName {
  hanzi: string;
  pinyin: string;
  translation: string;
}

/**
 * Reference visuelle vers l'asset du portrait.
 * V2 minimal : initiale stylisee + couleur de fond.
 * V2.5+ : SVG riche ou Rive state machine.
 */
export type PortraitAsset =
  | { kind: 'initial'; symbol: string }
  | { kind: 'svg'; src: string }
  | { kind: 'rive'; src: string; stateMachine: string };

export type CharacterMood =
  | 'neutral'
  | 'happy'
  | 'surprised'
  | 'frustrated'
  | 'proud';

export interface Character {
  id: CharacterId;
  name: CharacterName;
  role: CharacterRole;
  /** Court bio. 1 phrase. */
  background: string;
  /** 2 a 4 traits. */
  personality: string[];
  speakingStyle: SpeakingStyle;
  region?: City;
  /** Couleur thematique pour les UIs. Aligne au design system. */
  tone: CharacterTone;
  portraits: Partial<Record<CharacterMood, PortraitAsset>>;
  /** IDs des scenes / dialogues ou ce personnage apparait. */
  appearsIn: string[];
}
