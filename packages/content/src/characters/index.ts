import type { Character, CharacterId } from './types';

import { MEI } from './mei';
import { YUAN } from './yuan';
import { WANG } from './wang';
import { LIU } from './liu';

export const CHARACTERS: Character[] = [MEI, YUAN, WANG, LIU];

export const CHARACTER_BY_ID: Record<CharacterId, Character | undefined> = {
  mei: MEI,
  yuan: YUAN,
  liu: LIU,
  wang: WANG,
  anna: undefined,
  chen: undefined,
  xiaoming: undefined,
};

export function getCharacter(id: CharacterId): Character | undefined {
  return CHARACTER_BY_ID[id];
}

export function charactersByRegion(region: string): Character[] {
  return CHARACTERS.filter((c) => c.region === region);
}

export { MEI, YUAN, WANG, LIU };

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
