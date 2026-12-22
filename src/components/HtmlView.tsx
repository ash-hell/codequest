// Affiche une page HTML (carte Anki, exécution d'un exercice). Téléphone : WebView. Navigateur : HtmlView.web.tsx.
// La page parle à l'app avec window.ReactNativeWebView.postMessage(texte).
import { WebView } from 'react-native-webview';

// isolated: only matters in the browser (a WebView never shares the app's JavaScript or storage)
export function HtmlView({ html, onMessage }: { html: string; onMessage: (data: string) => void; isolated?: boolean }) {
  return (
    <WebView
      style={{ flex: 1 }}
      originWhitelist={['*']}
      source={{ html }}
      onMessage={(e) => onMessage(e.nativeEvent.data)}
    />
  );
}
