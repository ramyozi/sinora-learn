export { getTTSEngine, WebSpeechEngine, RemoteAudioEngine, CompositeTTSEngine } from './engine';
export type { TTSEngine, TTSOptions } from './engine';
export { useChineseTTS, type TTSState, type UseChineseTTSReturn } from './useChineseTTS';

// Compat : exports legacy maintenus pour ne pas casser les imports existants
// tant qu'on n'a pas migré 100% des consommateurs. À déprécier.
export { speak, speakSlow, isSpeechAvailable } from './speech';
