// Affiche une page HTML dans le navigateur (PC) avec une iframe.
import { useEffect, useRef } from 'react';
import { View } from 'react-native';

// Les pages appellent window.ReactNativeWebView.postMessage comme dans la WebView : on le relaie vers l'app.
const SHIM = "<script>window.ReactNativeWebView={postMessage:function(m){parent.postMessage(m,'*')}}</script>";

/** isolated: the page gets its own origin (no access to the app's storage); used for code that comes from courses. */
export function HtmlView({ html, onMessage, isolated }: { html: string; onMessage: (data: string) => void; isolated?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const listener = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && typeof e.data === 'string') onMessage(e.data);
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }, [onMessage]);
  return (
    <View style={{ flex: 1 }}>
      <iframe ref={frame} title="Content" sandbox={isolated ? 'allow-scripts' : undefined} srcDoc={SHIM + html} style={{ flex: 1, border: 0, width: '100%', height: '100%' }} />
    </View>
  );
}
