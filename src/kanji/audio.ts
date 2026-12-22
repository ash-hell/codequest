// Lecture automatique des sons d'une carte, l'un après l'autre (comme Anki), en natif.
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import type { AudioItem } from './anki';
import { mediaUrl } from './media';

setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});

let current: AudioPlayer | null = null;
let generation = 0;

export function stopAudio() {
  generation++;
  current?.remove();
  current = null;
  Speech.stop();
}

async function playFile(name: string) {
  const url = await mediaUrl(name);
  if (!url) return;
  return new Promise<void>((resolve) => {
    const player = createAudioPlayer(url);
    current = player;
    const done = () => { clearTimeout(timer); sub.remove(); resolve(); };
    const timer = setTimeout(done, 30_000); // sécurité : un son illisible ne bloque pas la file
    const sub = player.addListener('playbackStatusUpdate', (s) => { if (s.didJustFinish) done(); });
    player.play();
  });
}

const speak = (text: string, language: string) =>
  new Promise<void>((resolve) => Speech.speak(text, { language, onDone: resolve, onStopped: resolve, onError: () => resolve() }));

export async function playAll(items: AudioItem[]) {
  stopAudio();
  const gen = generation;
  for (const it of items) {
    if (gen !== generation) return; // carte suivante : on arrête la file
    if (it.kind === 'file') await playFile(it.name);
    else await speak(it.text, it.lang);
    current?.remove();
    current = null;
  }
}
