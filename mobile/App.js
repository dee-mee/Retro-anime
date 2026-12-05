import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, StyleSheet, Text, View } from 'react-native';
import { File, Paths } from 'expo-file-system';
import { StatusBar } from 'expo-status-bar';
import { NavigationBar } from 'expo-navigation-bar';
import { useKeepAwake } from 'expo-keep-awake';
import { Asset } from 'expo-asset';
import { WebView } from 'react-native-webview';

/**
 * The whole game is one HTML file (built by `npm run build:isekai` in the parent folder),
 * shipped inside the app and opened full-screen, landscape, in a WebView. Saves live in the
 * WebView's own storage on the device,
 * with a copy in the app's files (see SAVE_FILE).
 */
const GAME = require('./assets/game/game.html');

/**
 * A second copy of the save, in the app's own files. The WebView's storage reaches the disk
 * lazily, so a phone that kills the app soon after a save could lose the last few minutes.
 * The game sends every save here, and gets this copy back at start-up (it keeps the newer).
 */
const SAVE_FILE = new File(Paths.document, 'save.json');

function readBackup() {
  try {
    return SAVE_FILE.exists ? SAVE_FILE.textSync() : '';
  } catch {
    return '';
  }
}

function writeBackup(json) {
  try {
    if (!SAVE_FILE.exists) SAVE_FILE.create();
    SAVE_FILE.write(json);
  } catch {
    /* the WebView's own copy is still there */
  }
}

export default function App() {
  useKeepAwake();
  const [uri, setUri] = useState(null);
  const [error, setError] = useState(null);
  const [backup] = useState(readBackup);
  const web = useRef(null);

  // Going to the background: have the game write its save now, while it still can.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') web.current?.injectJavaScript('window.isekaiFlush && window.isekaiFlush(); true;');
    });
    return () => sub.remove();
  }, []);

  const onMessage = (e) => {
    try {
      const msg = JSON.parse(e.nativeEvent.data);
      if (msg?.type === 'save' && typeof msg.save === 'string') writeBackup(msg.save);
    } catch {
      /* not one of ours */
    }
  };

  useEffect(() => {
    Asset.fromModule(GAME)
      .downloadAsync()
      .then((asset) => setUri(asset.localUri))
      .catch((e) => setError(String(e?.message || e)));
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <NavigationBar hidden />
      {uri ? (
        <WebView
          ref={web}
          source={{ uri }}
          injectedJavaScriptObject={{ save: backup }}
          onMessage={onMessage}
          style={styles.root}
          originWhitelist={['*']}
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          javaScriptEnabled
          domStorageEnabled
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          overScrollMode="never"
          bounces={false}
          setBuiltInZoomControls={false}
          setDisplayZoomControls={false}
          androidLayerType="hardware"
          webviewDebuggingEnabled={__DEV__}
          onError={(e) => setError(e.nativeEvent.description)}
        />
      ) : (
        <View style={styles.center}>
          {error ? <Text style={styles.text}>Could not open the game: {error}</Text> : <ActivityIndicator color="#7fd8ff" size="large" />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#05080f' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { color: '#eaf6ff', padding: 24, textAlign: 'center' },
});
