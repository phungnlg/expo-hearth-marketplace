// Screenshot capture harness. When CAPTURE is true the app auto-navigates to the
// next route in CAPTURE_ROUTES on every cold launch (index persisted in
// AsyncStorage), so the simulator can be driven screen-by-screen with nothing but
// `simctl terminate` + `simctl launch`. Set CAPTURE back to false before shipping.
export const CAPTURE = false;

export const CAPTURE_ROUTES: string[] = [
  '/welcome',
  '/verify',
  '/(tabs)',
  '/(tabs)/search',
  '/filters',
  '/listing/maya',
  '/booking/maya',
  '/payment/maya',
  '/conversation?id=maya',
  '/(tabs)/profile',
  '/admin',
];
