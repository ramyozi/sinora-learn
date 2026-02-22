/**
 * Synthèse vocale.
 *
 * V1 : on s'appuie sur l'API SpeechSynthesis du navigateur en zh-CN.
 * V2 prévu : voix premium pré-enregistrées + offline cache.
 * V3 : possibilité d'utiliser un TTS serveur si la qualité native n'est pas suffisante.
 */

const LANG = 'zh-CN';

export function speak(text: string, opts?: { rate?: number; pitch?: number }): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = LANG;
  utter.rate = opts?.rate ?? 0.9;
  utter.pitch = opts?.pitch ?? 1;
  const voices = window.speechSynthesis.getVoices();
  const zhVoice = voices.find((v) => v.lang === LANG) ?? voices.find((v) => v.lang.startsWith('zh'));
  if (zhVoice) utter.voice = zhVoice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}

export function speakSlow(text: string): void {
  speak(text, { rate: 0.65 });
}

export function isSpeechAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}
