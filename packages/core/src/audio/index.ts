// Engine TTS (pas de dépendance React). Les hooks consommateurs vivent
// côté apps/web où React est une vraie dépendance résolue.

export {
  getTTSEngine,
  WebSpeechEngine,
  RemoteAudioEngine,
  CompositeTTSEngine,
} from './engine';
export type { TTSEngine, TTSOptions } from './engine';

// API legacy maintenue pour les anciens imports.
export { speak, speakSlow, isSpeechAvailable } from './speech';
