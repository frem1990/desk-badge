/*
 * Desk の入口の Service Worker(2026-11-28・ops/desk-badge/README.md)。
 * 送る側(ops/scripts/inbox_badge.py)から届く push の {"n": 件数} で、ホーム画面のアイコンの数字を変える。
 * iOS は「数字だけ変える無音の push」を認めない(通知を出さない push が 3 回で購読が消える)ので、毎回通知を 1 つ出す。
 * tag を固定にして上書きし、溜めない。見えなくするのは iPhone の設定(通知 → Desk でバッジだけ残す)
 */
var TAG = 'desk-badge';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

/** 届いた中身から件数(0〜999)。読めなければ null(数字は変えない) */
function countOf(data) {
  if (!data) return null;
  var o;
  try { o = data.json(); } catch (err) { return null; }
  var n = o && typeof o.n === 'number' ? Math.floor(o.n) : NaN;
  if (!(n >= 0)) return null;
  return Math.min(n, 999);
}

self.addEventListener('push', function (e) {
  var n = countOf(e.data);
  e.waitUntil((async function () {
    var nav = self.navigator;
    try {
      if (n !== null && nav && nav.setAppBadge) {
        if (n > 0) await nav.setAppBadge(n); else await nav.clearAppBadge();
      }
    } catch (err) { /* 数字が出せなくても通知は出す(出さないと購読が消える) */ }
    var body = n === null ? '件数を読めませんでした' : (n > 0 ? 'あなたの番 ' + n + '件' : 'あなたの番はありません');
    await self.registration.showNotification('Desk', { body: body, tag: TAG, silent: true, icon: 'icon-192.png', data: { n: n } });
  })());
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./'));
});
