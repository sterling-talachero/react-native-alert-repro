import { Alert, AppRegistry, AppState } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppState.addEventListener('change', (state) => {
  console.warn('state ' + state);
  if (state !== 'background') return;
  console.warn('raising');
  Alert.alert('Raised in the background', undefined, [{ text: 'OK', onPress: () => console.warn('pressed') }], {
    onDismiss: () => console.warn('dismissed'),
  });
});

AppRegistry.registerComponent(appName, () => App);
