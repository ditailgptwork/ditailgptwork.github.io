/* 수강신청 날짜표: 며칠 남았는지 적고, 달력 파일(.ics)을 만들어 준다. 이 쪽 안에서만 돌고 아무것도 보내지 않는다. */
(function () {
  var DAY = 86400000, box = document.querySelector('[data-course]');
  if (!box) return;
  function kst() { var d = new Date(Date.now() + 9 * 3600000); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); }
  function day(s) { var p = s.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function left(s, e) {
    var t = kst(), a = day(s), b = day(e);
    if (t > b) return ['끝남', 'off'];
    if (t >= a) return [a === b ? '오늘' : '진행 중', 'on'];
    return ['D-' + Math.round((a - t) / DAY), ''];
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(ms) { var d = new Date(ms); return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()); }
  function fold(s) { return s.replace(/([,;\\])/g, '\\$1'); }
  function ics(name, s, e, url) {
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ditail Labs//Course dates//KO', 'BEGIN:VEVENT',
      'UID:' + s + '-' + encodeURIComponent(name) + '@ditaillabs', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''),
      'DTSTART;VALUE=DATE:' + stamp(day(s)), 'DTEND;VALUE=DATE:' + stamp(day(e) + DAY), 'SUMMARY:' + fold(name),
      'DESCRIPTION:' + fold('여는 시각은 학교 공지에서 확인하세요. ' + url),
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + fold(name + ' 하루 전'), 'TRIGGER:-PT12H', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    return L.join('\r\n') + '\r\n';
  }
  var next = null;
  box.querySelectorAll('[data-s]').forEach(function (c) {
    var s = c.getAttribute('data-s'), e = c.getAttribute('data-e') || s, r = left(s, e), n = c.getAttribute('data-n');
    var tag = document.createElement('b'); tag.className = 'dd ' + r[1]; tag.textContent = r[0]; var v = c.querySelector('.v'); v.appendChild(document.createTextNode(' ')); v.appendChild(tag);
    if (r[1] !== 'off') {
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'cal'; btn.textContent = '+ 캘린더'; btn.setAttribute('aria-label', n + ' 캘린더에 넣기');
      btn.addEventListener('click', function () {
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics(n, s, e, c.getAttribute('data-u') || location.href)], { type: 'text/calendar;charset=utf-8' }));
        a.download = 'course-' + s + '.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      });
      c.appendChild(btn);
      if (r[0].indexOf('D-') === 0 && (!next || day(s) < next[0])) next = [day(s), n, r[0]];
    }
  });
  var out = box.querySelector('[data-next]');
  if (out && next) { out.textContent = '다음 차례: ' + next[1] + ' (' + next[2] + ')'; out.hidden = false; }
})();
