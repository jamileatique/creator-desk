/* Creator Desk — service worker: só avisos (não guarda cópia do app, pra sempre abrir a versão nova) */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });

self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function(list){
    for(var i = 0; i < list.length; i++){
      var c = list[i];
      if(new URL(c.url).origin === self.location.origin && 'focus' in c) return c.focus();
    }
    if(self.clients.openWindow) return self.clients.openWindow(url);
  }));
});

/* pronto pra avisos enviados pelo servidor (Web Push), quando ativarmos */
self.addEventListener('push', function(e){
  var d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(err){ d = {body: e.data ? e.data.text() : ''}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Creator Desk', {
    body: d.body || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: d.tag, data: {url: d.url || '/'}
  }));
});
