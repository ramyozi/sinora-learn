import type { Character, CharacterId } from './types';

import { MEI } from './mei';

export const CHARACTERS: Character[] = [MEI];

export const CHARACTER_BY_ID: Record<CharacterId, Character | undefined> = {
  mei: MEI,
  yuan: undefined,
  liu: undefined,
  wang: undefined,
  anna: undefined,
  chen: undefined,
  xiaoming: undefined,
};

export function getCharacter(id: CharacterId): Character | undefined {
  return CHARACTER_BY_ID[id];
}

export { MEI };

export type {
  Character,
  CharacterId,
  CharacterRole,
  CharacterName,
  CharacterMood,
  CharacterTone,
  PortraitAsset,
  SpeakingStyle,
} from './types';
