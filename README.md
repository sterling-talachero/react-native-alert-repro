# Android: an alert raised while the app is in the background is never shown

Reproducer for [react/react-native#61353](https://github.com/react/react-native/issues/61353).

This is the React Native 0.89.1 community template. The only code change is in [`index.js`](index.js): a listener that calls `Alert.alert` when the app goes to the background.

## Steps

1. `npm ci`
2. `npx react-native run-android --mode release`
3. Press Home.
4. Open the app again.

To follow the log: `adb logcat -s ReactNativeJS`

## Expected

The alert shows when the app comes back.

## Actual

Nothing shows, and neither `onPress` nor `onDismiss` runs:

```text
W ReactNativeJS: state active
W ReactNativeJS: state background
W ReactNativeJS: raising
W ReactNativeJS: state active
```
