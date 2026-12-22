// Médias des paquets Anki sur téléphone : fichiers dans le dossier Documents de l'app.
// La version navigateur (PC) est dans media.web.ts.
import type { DocumentPickerAsset } from 'expo-document-picker';
import { Directory, File, Paths } from 'expo-file-system';

const dir = new Directory(Paths.document, 'anki-media');
const MIME: Record<string, string> = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml',
};

export const readPicked = (asset: DocumentPickerAsset) => new File(asset.uri).bytes();

export function prepareMedia() {
  dir.create({ intermediates: true, idempotent: true });
}

export async function saveMedia(name: string, bytes: Uint8Array) {
  const f = new File(dir, name);
  f.create({ overwrite: true });
  await f.write(bytes);
}

/** URI lisible par le lecteur audio, ou null si le média manque. */
export async function mediaUrl(name: string) {
  const f = new File(dir, name);
  return f.exists ? f.uri : null;
}

/** Source d'image pour la WebView : data URI (la WebView n'a pas accès aux fichiers locaux). */
export async function imageSrc(name: string) {
  const mime = MIME[name.split('.').pop()!.toLowerCase()];
  const f = new File(dir, name);
  return mime && f.exists ? `data:${mime};base64,${await f.base64()}` : null;
}
