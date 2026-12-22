// Médias des paquets Anki dans le navigateur (PC) : Cache Storage, rapide pour des centaines de Mo.
import type { DocumentPickerAsset } from 'expo-document-picker';

const cache = () => caches.open('anki-media');
const key = (name: string) => `/anki-media/${encodeURIComponent(name)}`;
const urls = new Map<string, string>(); // une URL blob par média, réutilisée

export async function readPicked(asset: DocumentPickerAsset) {
  if (!asset.file) throw new Error('Unreadable file.');
  return new Uint8Array(await asset.file.arrayBuffer());
}

export function prepareMedia() {}

export async function saveMedia(name: string, bytes: Uint8Array) {
  urls.delete(name);
  await (await cache()).put(key(name), new Response(bytes as BlobPart));
}

export async function mediaUrl(name: string) {
  if (urls.has(name)) return urls.get(name)!;
  const res = await (await cache()).match(key(name));
  if (!res) return null;
  const url = URL.createObjectURL(await res.blob());
  urls.set(name, url);
  return url;
}

export const imageSrc = mediaUrl;
