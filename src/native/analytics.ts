// The one place usage events go through. Log what happened, never what the user typed or saved.
// To send events somewhere, replace this body with Firebase Analytics, PostHog or Amplitude;
// callers stay the same. Then list the data in App Privacy and the privacy policy.
type Params = Record<string, string | number | boolean>;

export function track(name: string, params?: Params) {
  if (__DEV__) console.log('[track]', name, params ?? '');
}
