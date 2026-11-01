import type { Character, CharacterId } from './types';

import { MEI } from './mei';
import { YUAN } from './yuan';
import { WANG } from './wang';
import { LIU } from './liu';
import { ANNA } from './anna';
import { CHEN } from './chen';
import { XIAOMING } from './xiaoming';

export const CHARACTERS: Character[] = [MEI, YUAN, WANG, LIU, ANNA, CHEN, XIAOMING];

export const CHARACTER_BY_ID: Record<CharacterId, Character> = {
  mei: MEI,
  yuan: YUAN,
  liu: LIU,
  wang: WANG,
  anna: ANNA,
  chen: CHEN,
  xiaoming: XIAOMING,
};

export function getCharacter(id: CharacterId): Character {
  return CHARACTER_BY_ID[id];
}

export function charactersByRegion(region: string): Character[] {
  return CHARACTERS.filter((c) => c.region === region);
}

export function charactersByRole(role: Character['role']): Character[] {
  return CHARACTERS.filter((c) => c.role === role);
}

export { MEI, YUAN, WANG, LIU, ANNA, CHEN, XIAOMING };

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
