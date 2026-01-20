import { getToken, onMessage, type MessagePayload } from 'firebase/messaging';
import { getFirebaseMessaging } from './firebase';
import { ref, set } from 'firebase/database';
import { firebaseDb } from './firebase';

export async function registerFcmTokenForDriver(driverId: string) {
  const vapidKey = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined;
  if (!vapidKey) return null;

  const messaging = await getFirebaseMessaging();
  if (!messaging) return null;

  // Browser permission prompt
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return null;

  const token = await getToken(messaging, { vapidKey });
  if (!token) return null;

  // Store token for server-side sending (Cloud Function / Admin SDK)
  await set(ref(firebaseDb, `drivers/${driverId}/fcmTokens/${token}`), true);
  return token;
}

export async function onForegroundMessage(handler: (payload: MessagePayload) => void) {
  const messaging = await getFirebaseMessaging();
  if (!messaging) return () => {};
  return onMessage(messaging, handler);
}

