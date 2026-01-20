import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { onForegroundMessage } from './firebase/messaging';

// Foreground FCM notifications (background requires SW integration)
// Foreground FCM notifications (background requires SW integration)
try {
  void onForegroundMessage((payload) => {
    const title = payload.notification?.title || 'ResQ Alert';
    const body = payload.notification?.body || 'New notification';
    // Minimal UI handling for now
    // eslint-disable-next-line no-alert
    alert(`${title}\n\n${body}`);
  });
} catch (e) {
  console.warn("Firebase Messaging not initialized (likely missing config). Notifications disabled.");
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
