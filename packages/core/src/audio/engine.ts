/**
 * Moteurs TTS pour le mandarin.
 *
 * Chaîne de fallback en runtime :
 *   1. WebSpeechEngine si une voix `zh*` est disponible localement
 *   2. RemoteAudioEngine via /api/tts (proxy serveur Google Translate)
 *
 * Chaque moteur retourne une promesse qui se résout quand la lecture est
 * terminée, ou se rejette en cas d'erreur. La fonction `stop()` coupe
 * proprement la lecture en cours.
 */

export interface TTSOptions {
  /** Vitesse de lecture. */
  rate?: 'normal' | 'slow';
  /** Hint d'AbortSignal pour annuler avant la fin. */
  signal?: AbortSignal;
}

export interface TTSEngine {
  /** Nom court du moteur pour logs / debug. */
  readonly name: string;
  /** True si le moteur peut être utilisé maintenant (côté client uniquement). */
  isReady(): Promise<boolean>;
  /** Joue le texte. Resolves à la fin de lecture ; rejects en cas d'erreur. */
  speak(text: string, opts?: TTSOptions): Promise<void>;
  /** Coupe la lecture en cours, si applicable. */
  stop(): void;
}

const isBrowser = typeof window !== 'undefined';

// ────────────────────────────────────────────────────────────────────────────
// WebSpeechEngine
// ────────────────────────────────────────────────────────────────────────────

let cachedZhVoice: SpeechSynthesisVoice | null | undefined;

async function loadZhVoice(timeoutMs = 1500): Promise<SpeechSynthesisVoice | null> {
  if (!isBrowser || !('speechSynthesis' in window)) return null;
  if (cachedZhVoice !== undefined) return cachedZhVoice;

  const synth = window.speechSynthesis;

  // Sur Chromium, la première lecture de getVoices() peut être vide ;
  // la liste arrive via l'event 'voiceschanged'. On attend jusqu'à
  // timeoutMs, puis on se rabat sur ce qu'on a.
  const pickZh = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    return (
      voices.find((v) => v.lang === 'zh-CN') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh-cn')) ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ??
      null
    );
  };

  const immediate = pickZh(synth.getVoices());
  if (immediate) {
    cachedZhVoice = immediate;
    return immediate;
  }

  const found = await new Promise<SpeechSynthesisVoice | null>((resolve) => {
    let done = false;
    const finish = (v: SpeechSynthesisVoice | null) => {
      if (done) return;
      done = true;
      synth.removeEventListener('voiceschanged', onChange);
      resolve(v);
    };
    const onChange = () => finish(pickZh(synth.getVoices()));
    synth.addEventListener('voiceschanged', onChange);
    setTimeout(() => finish(pickZh(synth.getVoices())), timeoutMs);
  });

  cachedZhVoice = found;
  return found;
}

export class WebSpeechEngine implements TTSEngine {
  readonly name = 'web-speech';
  private current: SpeechSynthesisUtterance | null = null;

  async isReady(): Promise<boolean> {
    if (!isBrowser || !('speechSynthesis' in window)) return false;
    const voice = await loadZhVoice();
    return Boolean(voice);
  }

  async speak(text: string, opts: TTSOptions = {}): Promise<void> {
    if (!isBrowser || !('speechSynthesis' in window)) {
      throw new Error('speech synthesis unavailable');
    }
    const voice = await loadZhVoice();
    if (!voice) throw new Error('no zh voice');

    // Workaround Chrome : `cancel()` immédiatement suivi de `speak()` rate
    // parfois la première lecture. On laisse un tick au scheduler.
    this.stop();
    await new Promise((r) => setTimeout(r, 30));

    return new Promise((resolve, reject) => {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      utter.voice = voice;
      utter.rate = opts.rate === 'slow' ? 0.65 : 0.95;
      utter.pitch = 1;
      utter.onend = () => {
        if (this.current === utter) this.current = null;
        resolve();
      };
      utter.onerror = (e) => {
        if (this.current === utter) this.current = null;
        reject(new Error(`web-speech error: ${e.error ?? 'unknown'}`));
      };

      if (opts.signal?.aborted) {
        reject(new DOMException('aborted', 'AbortError'));
        return;
      }
      opts.signal?.addEventListener('abort', () => {
        this.stop();
        reject(new DOMException('aborted', 'AbortError'));
      });

      this.current = utter;
      window.speechSynthesis.speak(utter);
    });
  }

  stop(): void {
    if (!isBrowser || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    this.current = null;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// RemoteAudioEngine (via /api/tts proxy)
// ────────────────────────────────────────────────────────────────────────────

export class RemoteAudioEngine implements TTSEngine {
  readonly name = 'remote-audio';
  private current: HTMLAudioElement | null = null;
  private cache = new Map<string, string>();

  isReady(): Promise<boolean> {
    return Promise.resolve(isBrowser);
  }

  private srcFor(text: string, slow: boolean): string {
    const key = `${slow ? '1' : '0'}:${text}`;
    if (this.cache.has(key)) return this.cache.get(key)!;
    const url = `/api/tts?text=${encodeURIComponent(text)}${slow ? '&slow=1' : ''}`;
    this.cache.set(key, url);
    return url;
  }

  async speak(text: string, opts: TTSOptions = {}): Promise<void> {
    if (!isBrowser) throw new Error('remote audio requires browser');

    this.stop();
    const audio = new Audio(this.srcFor(text, opts.rate === 'slow'));
    audio.preload = 'auto';
    this.current = audio;

    return new Promise<void>((resolve, reject) => {
      audio.onended = () => {
        if (this.current === audio) this.current = null;
        resolve();
      };
      audio.onerror = () => {
        if (this.current === audio) this.current = null;
        reject(new Error('remote audio error'));
      };

      if (opts.signal?.aborted) {
        reject(new DOMException('aborted', 'AbortError'));
        return;
      }
      opts.signal?.addEventListener('abort', () => {
        this.stop();
        reject(new DOMException('aborted', 'AbortError'));
      });

      audio.play().catch((err) => {
        if (this.current === audio) this.current = null;
        reject(err);
      });
    });
  }

  stop(): void {
    if (!this.current) return;
    try {
      this.current.pause();
      this.current.currentTime = 0;
    } catch {
      /* ignore */
    }
    this.current = null;
  }
}

// ────────────────────────────────────────────────────────────────────────────
// Composite engine : essaie WebSpeech puis Remote
// ────────────────────────────────────────────────────────────────────────────

export class CompositeTTSEngine implements TTSEngine {
  readonly name = 'composite';

  private webSpeech = new WebSpeechEngine();
  private remote = new RemoteAudioEngine();
  private active: TTSEngine | null = null;

  async isReady(): Promise<boolean> {
    return (await this.webSpeech.isReady()) || (await this.remote.isReady());
  }

  /** Renseigne quel moteur a été choisi pour la dernière lecture. */
  get lastUsed(): string | null {
    return this.active?.name ?? null;
  }

  async speak(text: string, opts: TTSOptions = {}): Promise<void> {
    // 1. Web Speech si voix zh dispo
    if (await this.webSpeech.isReady()) {
      try {
        this.active = this.webSpeech;
        await this.webSpeech.speak(text, opts);
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') throw err;
        // Tombe sur le remote en cas d'erreur transitoire
      }
    }

    // 2. Remote audio (proxy serveur)
    this.active = this.remote;
    await this.remote.speak(text, opts);
  }

  stop(): void {
    this.webSpeech.stop();
    this.remote.stop();
    this.active = null;
  }
}

let _singleton: CompositeTTSEngine | null = null;
export function getTTSEngine(): CompositeTTSEngine {
  if (!_singleton) _singleton = new CompositeTTSEngine();
  return _singleton;
}
