importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAD2JTDVAOOnmt5ggg9h4lxaLBAB2-CJ5s',
  authDomain: 'next2pdf-91479.firebaseapp.com',
  projectId: 'next2pdf-91479',
  messagingSenderId: '1030738699284',
  appId: 'PASTE_APP_ID'
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = (payload.notification && payload.notification.title) || 'Altema Files';
  const body = (payload.notification && payload.notification.body) || '';
  self.registration.showNotification(title, {
    body: body,
    icon: 'icon.svg',
    data: { url: 'https://prakash-design-alt.github.io/Next2pdf/gallery.html' }
  });
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
