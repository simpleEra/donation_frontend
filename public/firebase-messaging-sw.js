// Stub: this app does not use Firebase messaging.
// A stale service worker from another localhost project keeps requesting this file.
// This stub unregisters itself so the 404 stops.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => {
  self.registration.unregister();
});
