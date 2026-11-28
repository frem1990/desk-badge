// Desk の入口の設定(公開してよい値だけ。ops/desk-badge/README.md)
// desk:  Desk(GAS)の公開の URL。ops/scripts/inbox_notify.py の DEFAULT_URL と同じ
// vapid: push の公開鍵(2026-11-28 に webpush_send.py keys で作った。秘密の鍵は送る側の手元だけ)
// このフォルダは公開の場所に出る(ops/desk-badge/README.md)。秘密・名前・社内のことは書かない
window.DESK_BADGE = {
  desk: 'https://script.google.com/a/macros/abc-trading.biz/s/AKfycbygFVgVXQ249-vud-i-dBsg9K9R6PbCvR218UNC__hhLoeGRvbiA9jy702Pw0QsA2Y/exec',
  vapid: 'BDp0tFoe2UuqLp5J6IAAzGVU-mFHdeXJl-TRlrMpJyYDqmXqn69sB_j-lLZREmESaGL15T437x9_EnJaMg26z7A'
};
