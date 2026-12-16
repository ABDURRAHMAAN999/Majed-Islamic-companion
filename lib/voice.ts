export type AudienceMode = "kid" | "teen" | "elder";

export interface SpeakOptions {
  langMode: "arabic" | "english";
  fallbackText?: string;
  onDone?: () => void;
}

let activeQueueToken = 0;

function pickVoice(langMode: "arabic" | "english"): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return undefined;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  if (langMode === "arabic") {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith("ar") && v.localService) ??
      voices.find((v) => v.lang.toLowerCase().startsWith("ar"))
    );
  }

  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("en") && v.localService) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
    voices[0]
  );
}

function splitIntoChunks(text: string): string[] {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];

  // Split by sentence/clause punctuation while keeping chunks manageable for mobile/desktop TTS
  const parts = cleaned
    .split(/(?<=[.!?।؛])\s+/)
    .flatMap((part) => (part.length > 180 ? part.match(/.{1,170}(?:\s|$)/g) ?? [part] : [part]))
    .map((s) => s.trim())
    .filter(Boolean);

  return parts.length > 0 ? parts : [cleaned];
}

function playFallbackTone(): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
    window.setTimeout(() => {
      void ctx.close();
    }, 400);
  } catch {
    // Ignore audio context restrictions
  }
}

export function speakGuidance(
  text: string,
  mode: AudienceMode,
  options?: SpeakOptions
): void {
  const langMode = options?.langMode ?? "english";
  const onDone = options?.onDone;
  const token = ++activeQueueToken;

  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    playFallbackTone();
    onDone?.();
    return;
  }

  const synth = window.speechSynthesis;
  synth.cancel();

  const beginQueue = () => {
    if (token !== activeQueueToken) return;

    const chosenVoice = pickVoice(langMode);
    const sourceText =
      langMode === "arabic" && !chosenVoice && options?.fallbackText
        ? options.fallbackText
        : text;

    const chunks = splitIntoChunks(sourceText);
    if (chunks.length === 0) {
      onDone?.();
      return;
    }

    let index = 0;
    let spokeAny = false;

    const speakNext = () => {
      if (token !== activeQueueToken) return;
      if (index >= chunks.length) {
        if (!spokeAny) playFallbackTone();
        onDone?.();
        return;
      }

      const chunk = chunks[index++];
      const utterance = new SpeechSynthesisUtterance(chunk);

      if (mode === "elder") {
        utterance.rate = 0.86;
        utterance.pitch = 0.96;
      } else if (mode === "kid") {
        utterance.rate = 0.95;
        utterance.pitch = 1.08;
      } else {
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
      }

      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else if (langMode === "english") {
        utterance.lang = "en-US";
      }

      let finishedChunk = false;
      const finishChunk = () => {
        if (finishedChunk || token !== activeQueueToken) return;
        finishedChunk = true;
        window.clearTimeout(safetyTimer);
        speakNext();
      };

      utterance.onstart = () => {
        spokeAny = true;
      };
      utterance.onend = finishChunk;
      utterance.onerror = finishChunk;

      // Safety fallback if a browser drops onend on a chunk
      const estimatedMs = Math.max(2500, chunk.length * 95);
      const safetyTimer = window.setTimeout(finishChunk, estimatedMs);

      if (synth.paused) {
        synth.resume();
      }
      synth.speak(utterance);
    };

    speakNext();
  };

  if (synth.getVoices().length > 0) {
    beginQueue();
  } else {
    const onVoicesChanged = () => {
      synth.removeEventListener("voiceschanged", onVoicesChanged);
      beginQueue();
    };
    synth.addEventListener("voiceschanged", onVoicesChanged);
    window.setTimeout(() => {
      synth.removeEventListener("voiceschanged", onVoicesChanged);
      beginQueue();
    }, 250);
  }
}

export function stopGuidance(): void {
  activeQueueToken++;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  window.speechSynthesis.cancel();
}