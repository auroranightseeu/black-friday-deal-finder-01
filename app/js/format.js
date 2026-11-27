/* Formatting only: money from cents, discount percent, WIB timestamps, relative time, and HTML escaping. Every string
   the rest of the app prints goes through one of these, so prices line up and nothing unescaped reaches innerHTML. */
(function () {
  var DF = (window.DF = window.DF || {});

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function money(cents) {
    if (typeof cents !== 'number' || !isFinite(cents)) return '—';
    var whole = Math.floor(Math.abs(cents) / 100);
    var frac = Math.abs(cents) % 100;
    return (cents < 0 ? '-$' : '$') + whole.toLocaleString('en-US') + '.' + (frac < 10 ? '0' + frac : String(frac));
  }

  function pct(part, whole) {
    if (typeof part !== 'number' || typeof whole !== 'number' || !whole || whole <= part) return 0;
    return Math.round(((whole - part) / whole) * 100);
  }

  /* An ISO instant with an offset, read as the wall clock of that offset: 2026-11-27T14:42:00+07:00 -> 27 Nov 14:42. */
  function wib(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(String(iso || ''));
    if (!m) return '—';
    return Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] + ' ' + m[4] + ':' + m[5] + ' WIB';
  }

  function wibDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    if (!m) return '—';
    return Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1];
  }

  function date(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || ''));
    if (!m) return '—';
    return Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] + ' ' + m[1].slice(2);
  }

  function ago(iso, now) {
    var t = Date.parse(String(iso || ''));
    if (!isFinite(t)) return '—';
    var mins = Math.max(0, Math.round((now - t) / 60000));
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + ' min ago';
    var hours = Math.round(mins / 60);
    if (hours < 24) return hours + (hours === 1 ? ' hour ago' : ' hours ago');
    var days = Math.round(hours / 24);
    return days + (days === 1 ? ' day ago' : ' days ago');
  }

  var ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ENTITIES[c]; });
  }

  function host(url) {
    var m = /^https?:\/\/([^/?#]+)/i.exec(String(url || ''));
    return m ? m[1].replace(/^www\./, '') : '';
  }

  DF.fmt = { money: money, pct: pct, wib: wib, wibDate: wibDate, date: date, ago: ago, esc: esc, host: host };
})();
