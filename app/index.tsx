import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { CAPTURE, CAPTURE_ROUTES } from '../src/capture';

export default function Index() {
  const [route, setRoute] = useState<string | null>(CAPTURE ? null : '/welcome');

  useEffect(() => {
    if (!CAPTURE) return;
    (async () => {
      const raw = await AsyncStorage.getItem('capIdx');
      const idx = raw ? parseInt(raw, 10) : 0;
      await AsyncStorage.setItem('capIdx', String((idx + 1) % CAPTURE_ROUTES.length));
      setRoute(CAPTURE_ROUTES[idx] ?? '/welcome');
    })();
  }, []);

  if (!route) return null;
  return <Redirect href={route as any} />;
}
