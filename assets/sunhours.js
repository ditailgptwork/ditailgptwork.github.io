/* sun strength on a tilted panel, hour by hour. Sun position is computed; clouds come from a forecast. */
(function (g) {
  var R = Math.PI / 180;
  /** sun elevation and azimuth (degrees, azimuth from north clockwise) at a UTC time */
  function sun(t, lat, lon) {
    var d = t / 86400000 + 2440587.5 - 2451545, L = (280.46 + 0.9856474 * d) % 360, a = (357.528 + 0.9856003 * d) % 360 * R;
    var l = (L + 1.915 * Math.sin(a) + 0.02 * Math.sin(2 * a)) * R, e = (23.439 - 4e-7 * d) * R;
    var ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
    var h = ((18.697374558 + 24.06570982441908 * d) % 24 * 15 + lon) * R - ra, p = lat * R;
    var el = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(h));
    var az = Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(p) - Math.sin(p) * Math.cos(h));
    return { el: el / R, az: (az / R + 360) % 360 };
  }
  /** clouds 0..1 that count: low cloud blocks most, thin high cloud little */
  function veil(c) {
    if (c.low == null) return c.all;
    var v = 1 - (1 - c.low) * (1 - 0.8 * c.mid) * (1 - 0.35 * c.high);
    return Math.min(v, c.all == null ? 1 : Math.max(c.all, v * 0.6));
  }
  /** W/m2 on the panel at one moment. face = degrees from north, tilt = 0 flat .. 90 upright */
  function poa(t, lat, lon, cloud, face, tilt) {
    var s = sun(t, lat, lon); if (s.el <= 0.5) return 0;
    var z = Math.sin(s.el * R), clear = 1098 * z * Math.exp(-0.057 / z);
    var ghi = clear * (1 - 0.75 * Math.pow(cloud, 3.4));
    var kd = 0.14 + 0.86 * Math.pow(cloud, 1.6), dif = Math.min(ghi, Math.max(clear * 0.14, ghi * kd)), bh = ghi - dif;
    var dni = Math.min(950, bh / Math.max(z, 0.06));
    var ci = z * Math.cos(tilt * R) + Math.cos(s.el * R) * Math.sin(tilt * R) * Math.cos((s.az - face) * R);
    return dni * Math.max(0, ci) + dif * (1 + Math.cos(tilt * R)) / 2 + ghi * 0.2 * (1 - Math.cos(tilt * R)) / 2;
  }
  /** mean over one hour starting at t */
  function hour(t, lat, lon, c0, c1, face, tilt) {
    var m = 0; for (var i = 0; i < 4; i++) { var k = (i + 0.5) / 4; m += poa(t + k * 3600000, lat, lon, c0 * (1 - k) + (c1 == null ? c0 : c1) * k, face, tilt); }
    return m / 4;
  }
  /** strongest run of n hours inside [a, b) of the list; returns {i, mean} */
  function best(v, n, a, b) {
    var r = null; for (var i = Math.max(0, a); i + n <= Math.min(v.length, b); i++) { var m = 0; for (var k = 0; k < n; k++) m += v[i + k]; m /= n; if (!r || m > r.mean + 1e-6) r = { i: i, mean: m }; } return r;
  }
  g.SunHours = { sun: sun, veil: veil, poa: poa, hour: hour, best: best };
})(window);
/* Best sun hours for the washing machine. Sun position is computed here; clouds: MET Norway (CC BY 4.0), in Korea the KMA forecast from our own feed.
   No tracking. The place stays on this device; it is sent only to the weather service, rounded to about 1 km. */
(function () {
  var box = document.getElementById('sh'); if (!box) return;
  var E = window.SunHours, H = 3600000, lang = (document.documentElement.lang || 'en').slice(0, 2);
  var T = {
    en: { here: 'My location', place: 'Place', today: 'Today', tom: 'Tomorrow', best: 'Best hours today', bestT: 'Best hours tomorrow', run: { wash: 'Washing machine', dish: 'Dishwasher', dry: 'Dryer', bike: 'E-bike battery' },
      good: 'Good to start now', any: 'Any hour', soon: 'Wait until %s', gone: 'Today’s best hours are over', weak: 'Thick cloud, so the hour matters little', weakT: 'Thick cloud, so the hour matters little', night: 'The sun is down',
      more: 'Tomorrow the sun gives %s× as much', less: 'Today gives %s× as much as tomorrow', same: 'Tomorrow looks about the same', face: 'Facing', faces: { S: 'South', SE: 'South-east', SW: 'South-west', E: 'East', W: 'West', EW: 'East + west' }, facesS: { S: 'North', SE: 'North-east', SW: 'North-west', E: 'East', W: 'West', EW: 'East + west' },
      tilt: 'Mounted', tilts: { roof: 'On a roof', flat: 'Nearly flat', up: 'Upright, balcony' }, size: 'Panels', about: 'about %s W', full: '%s% of full power', src: 'Clouds: MET Norway forecast. Sun: calculated. An estimate, not a reading from your inverter; shade is not included.', srcKR: 'Sky: KMA daily forecast. Sun: calculated. An estimate, not a reading from your inverter.', load: 'Looking up the sky', err: 'The forecast did not load. Please try again in a moment.', deny: 'No location. Pick a place from the list.', out: 'No forecast shown for this country yet.', share: 'Share', copied: 'Link copied',
      hr: function (h) { h = (h + 24) % 24; return (h % 12 || 12) + (h < 12 ? ' am' : ' pm'); }, span: function (a, b) { var p = a % 24 < 12, q = b % 24 < 12; return (a % 12 || 12) + (p === q ? '' : p ? ' am' : ' pm') + '–' + (b % 12 || 12) + (q ? ' am' : ' pm'); }, tick: function (h) { return (h % 12 || 12) + (h < 12 ? 'a' : 'p'); } },
    nl: { here: 'Mijn locatie', place: 'Plaats', today: 'Vandaag', tom: 'Morgen', best: 'Beste uren vandaag', bestT: 'Beste uren morgen', run: { wash: 'Wasmachine', dish: 'Vaatwasser', dry: 'Droger', bike: 'Fietsaccu' },
      good: 'Nu aanzetten kan prima', any: 'Maakt niet uit', soon: 'Wacht tot %s', gone: 'De beste uren van vandaag zijn voorbij', weak: 'Dikke bewolking, het uur scheelt weinig', weakT: 'Dikke bewolking, het uur scheelt weinig', night: 'De zon is onder',
      more: 'Morgen geeft de zon %s× zoveel', less: 'Vandaag geeft de zon %s× zoveel als morgen', same: 'Morgen is ongeveer gelijk', face: 'Richting', faces: { S: 'Zuid', SE: 'Zuidoost', SW: 'Zuidwest', E: 'Oost', W: 'West', EW: 'Oost + west' },
      tilt: 'Ligging', tilts: { roof: 'Schuin dak', flat: 'Bijna plat', up: 'Rechtop, balkon' }, size: 'Panelen', about: 'ongeveer %s W', full: '%s% van vol vermogen', src: 'Bewolking: verwachting van MET Norway. Zon: berekend. Een schatting, geen meting van je omvormer; schaduw telt niet mee.', load: 'We kijken naar de lucht', err: 'De verwachting laadt niet. Probeer het zo nog eens.', deny: 'Geen locatie. Kies een plaats uit de lijst.', out: 'Voor dit land tonen we nog geen verwachting.', share: 'Delen', copied: 'Link gekopieerd' },
    de: { here: 'Mein Standort', place: 'Ort', today: 'Heute', tom: 'Morgen', best: 'Beste Stunden heute', bestT: 'Beste Stunden morgen', run: { wash: 'Waschmaschine', dish: 'Spülmaschine', dry: 'Trockner', bike: 'E-Bike-Akku' },
      good: 'Jetzt ist eine gute Zeit', any: 'Egal wann', soon: 'Warten bis %s', gone: 'Die besten Stunden von heute sind vorbei', weak: 'Dichte Wolken, die Uhrzeit macht wenig aus', weakT: 'Dichte Wolken, die Uhrzeit macht wenig aus', night: 'Die Sonne ist untergegangen',
      more: 'Morgen liefert die Sonne %s× so viel', less: 'Heute liefert die Sonne %s× so viel wie morgen', same: 'Morgen sieht es ähnlich aus', face: 'Richtung', faces: { S: 'Süd', SE: 'Südost', SW: 'Südwest', E: 'Ost', W: 'West', EW: 'Ost + West' },
      tilt: 'Montage', tilts: { roof: 'Schrägdach', flat: 'Fast flach', up: 'Senkrecht am Balkon' }, size: 'Module', about: 'rund %s W', full: '%s% der vollen Leistung', src: 'Wolken: Vorhersage von MET Norway. Sonnenstand: berechnet. Eine Schätzung, kein Messwert deines Wechselrichters; Schatten ist nicht eingerechnet.', load: 'Wir schauen nach dem Himmel', err: 'Die Vorhersage lädt nicht. Bitte gleich noch einmal versuchen.', deny: 'Kein Standort. Wähle einen Ort aus der Liste.', out: 'Für dieses Land zeigen wir noch keine Vorhersage.', share: 'Teilen', copied: 'Link kopiert' },
    ko: { here: '내 위치', place: '지역', today: '오늘', tom: '내일', best: '오늘 해가 센 시간', bestT: '내일 해가 센 시간', run: { wash: '세탁기', dish: '식기세척기', dry: '건조기', bike: '자전거 배터리' },
      good: '지금 돌려도 좋아요', any: '아무 때나', soon: '%s까지 기다려요', gone: '오늘 센 시간은 지났어요', weak: '구름이 두꺼워서 언제 돌려도 비슷해요', weakT: '구름이 두꺼워서 언제 돌려도 비슷해요', night: '해가 졌어요',
      more: '내일은 해가 %s배 세요', less: '오늘이 내일보다 %s배 세요', same: '내일도 비슷해요', face: '방향', faces: { S: '남', SE: '남동', SW: '남서', E: '동', W: '서', EW: '동 + 서' },
      tilt: '설치', tilts: { roof: '지붕에 비스듬히', flat: '거의 눕힘', up: '난간에 세움' }, size: '패널', about: '약 %sW', full: '최대 출력의 %s%', src: '구름은 MET Norway 예보, 해의 위치는 계산값이에요. 인버터 측정값이 아닌 추정이고 그늘은 빠져 있어요.', srcKR: '하늘은 기상청 하루 예보, 해의 위치는 계산값이에요. 인버터 측정값이 아닌 추정이고 그늘은 빠져 있어요.', load: '하늘을 보는 중이에요', err: '예보를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.', deny: '위치를 받지 못했어요. 목록에서 골라 주세요.', out: '이 나라는 아직 예보를 보여 주지 않아요.', share: '공유', copied: '주소를 복사했어요',
      hr: function (h) { return (h + 24) % 24 + '시'; }, span: function (a, b) { return a + '~' + b + '시'; }, tick: function (h) { return h; } }
  };
  var S = T[lang] || T.en, p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  if (!S.hr) { S.hr = function (h) { return lang === 'de' ? (h + 24) % 24 + ' Uhr' : p2((h + 24) % 24) + ':00'; }; S.span = function (a, b) { return lang === 'de' ? a + '–' + b + ' Uhr' : p2(a) + ':00–' + p2(b) + ':00'; }; S.tick = function (h) { return h; }; }
  // id, name, lat, lon, tz, country
  var A = 'Europe/Amsterdam', D = 'Europe/Berlin', L = 'Europe/London', B = 'Europe/Brussels', NY = 'America/New_York', CH = 'America/Chicago', DE = 'America/Denver', LA = 'America/Los_Angeles';
  var C = [['amsterdam', 'Amsterdam', 52.37, 4.9, A, 'NL'], ['rotterdam', 'Rotterdam', 51.92, 4.48, A, 'NL'], ['den-haag', 'Den Haag', 52.08, 4.31, A, 'NL'], ['utrecht', 'Utrecht', 52.09, 5.12, A, 'NL'], ['eindhoven', 'Eindhoven', 51.44, 5.48, A, 'NL'], ['groningen', 'Groningen', 53.22, 6.57, A, 'NL'], ['tilburg', 'Tilburg', 51.56, 5.09, A, 'NL'], ['breda', 'Breda', 51.59, 4.78, A, 'NL'], ['nijmegen', 'Nijmegen', 51.84, 5.86, A, 'NL'], ['arnhem', 'Arnhem', 51.98, 5.91, A, 'NL'], ['enschede', 'Enschede', 52.22, 6.9, A, 'NL'], ['zwolle', 'Zwolle', 52.51, 6.09, A, 'NL'], ['leeuwarden', 'Leeuwarden', 53.2, 5.79, A, 'NL'], ['maastricht', 'Maastricht', 50.85, 5.69, A, 'NL'], ['middelburg', 'Middelburg', 51.5, 3.61, A, 'NL'],
    ['antwerpen', 'Antwerpen', 51.22, 4.4, B, 'BE'], ['gent', 'Gent', 51.05, 3.72, B, 'BE'], ['brussel', 'Brussel', 50.85, 4.35, B, 'BE'],
    ['berlin', 'Berlin', 52.52, 13.41, D, 'DE'], ['hamburg', 'Hamburg', 53.55, 9.99, D, 'DE'], ['muenchen', 'München', 48.14, 11.58, D, 'DE'], ['koeln', 'Köln', 50.94, 6.96, D, 'DE'], ['frankfurt', 'Frankfurt', 50.11, 8.68, D, 'DE'], ['stuttgart', 'Stuttgart', 48.78, 9.18, D, 'DE'], ['duesseldorf', 'Düsseldorf', 51.23, 6.78, D, 'DE'], ['leipzig', 'Leipzig', 51.34, 12.37, D, 'DE'], ['dortmund', 'Dortmund', 51.51, 7.47, D, 'DE'], ['bremen', 'Bremen', 53.08, 8.8, D, 'DE'], ['dresden', 'Dresden', 51.05, 13.74, D, 'DE'], ['hannover', 'Hannover', 52.37, 9.73, D, 'DE'], ['nuernberg', 'Nürnberg', 49.45, 11.08, D, 'DE'], ['freiburg', 'Freiburg', 47.99, 7.85, D, 'DE'], ['kiel', 'Kiel', 54.32, 10.14, D, 'DE'], ['rostock', 'Rostock', 54.09, 12.1, D, 'DE'], ['erfurt', 'Erfurt', 50.98, 11.03, D, 'DE'], ['wien', 'Wien', 48.21, 16.37, 'Europe/Vienna', 'AT'], ['graz', 'Graz', 47.07, 15.44, 'Europe/Vienna', 'AT'], ['zuerich', 'Zürich', 47.38, 8.54, 'Europe/Zurich', 'CH'],
    ['london', 'London', 51.51, -0.13, L, 'GB'], ['birmingham', 'Birmingham', 52.48, -1.9, L, 'GB'], ['manchester', 'Manchester', 53.48, -2.24, L, 'GB'], ['leeds', 'Leeds', 53.8, -1.55, L, 'GB'], ['bristol', 'Bristol', 51.45, -2.59, L, 'GB'], ['newcastle', 'Newcastle', 54.98, -1.61, L, 'GB'], ['norwich', 'Norwich', 52.63, 1.3, L, 'GB'], ['plymouth', 'Plymouth', 50.38, -4.14, L, 'GB'], ['cardiff', 'Cardiff', 51.48, -3.18, L, 'GB'], ['edinburgh', 'Edinburgh', 55.95, -3.19, L, 'GB'], ['glasgow', 'Glasgow', 55.86, -4.25, L, 'GB'], ['belfast', 'Belfast', 54.6, -5.93, L, 'GB'], ['dublin', 'Dublin', 53.35, -6.26, 'Europe/Dublin', 'IE'], ['cork', 'Cork', 51.9, -8.47, 'Europe/Dublin', 'IE'],
    ['new-york', 'New York', 40.71, -74.01, NY, 'US'], ['boston', 'Boston', 42.36, -71.06, NY, 'US'], ['portland-me', 'Portland, ME', 43.66, -70.26, NY, 'US'], ['burlington', 'Burlington, VT', 44.48, -73.21, NY, 'US'], ['hartford', 'Hartford', 41.76, -72.67, NY, 'US'], ['newark', 'Newark', 40.74, -74.17, NY, 'US'], ['baltimore', 'Baltimore', 39.29, -76.61, NY, 'US'], ['richmond', 'Richmond', 37.54, -77.44, NY, 'US'], ['atlanta', 'Atlanta', 33.75, -84.39, NY, 'US'], ['miami', 'Miami', 25.76, -80.19, NY, 'US'], ['chicago', 'Chicago', 41.88, -87.63, CH, 'US'], ['austin', 'Austin', 30.27, -97.74, CH, 'US'], ['denver', 'Denver', 39.74, -104.99, DE, 'US'], ['salt-lake-city', 'Salt Lake City', 40.76, -111.89, DE, 'US'], ['phoenix', 'Phoenix', 33.45, -112.07, 'America/Phoenix', 'US'], ['los-angeles', 'Los Angeles', 34.05, -118.24, LA, 'US'], ['san-francisco', 'San Francisco', 37.77, -122.42, LA, 'US'], ['seattle', 'Seattle', 47.61, -122.33, LA, 'US'], ['toronto', 'Toronto', 43.65, -79.38, 'America/Toronto', 'CA'], ['vancouver', 'Vancouver', 49.28, -123.12, 'America/Vancouver', 'CA'],
    ['sydney', 'Sydney', -33.87, 151.21, 'Australia/Sydney', 'AU'], ['melbourne', 'Melbourne', -37.81, 144.96, 'Australia/Melbourne', 'AU'], ['brisbane', 'Brisbane', -27.47, 153.03, 'Australia/Brisbane', 'AU'], ['adelaide', 'Adelaide', -34.93, 138.6, 'Australia/Adelaide', 'AU'], ['perth', 'Perth', -31.95, 115.86, 'Australia/Perth', 'AU'], ['auckland', 'Auckland', -36.85, 174.76, 'Pacific/Auckland', 'NZ'],
    ['paris', 'Paris', 48.86, 2.35, 'Europe/Paris', 'FR'], ['lyon', 'Lyon', 45.76, 4.84, 'Europe/Paris', 'FR'], ['madrid', 'Madrid', 40.42, -3.7, 'Europe/Madrid', 'ES'], ['barcelona', 'Barcelona', 41.39, 2.17, 'Europe/Madrid', 'ES'], ['roma', 'Roma', 41.9, 12.5, 'Europe/Rome', 'IT'], ['milano', 'Milano', 45.46, 9.19, 'Europe/Rome', 'IT'], ['warszawa', 'Warszawa', 52.23, 21.01, 'Europe/Warsaw', 'PL'], ['kobenhavn', 'København', 55.68, 12.57, 'Europe/Copenhagen', 'DK'], ['stockholm', 'Stockholm', 59.33, 18.07, 'Europe/Stockholm', 'SE']];
  var K = [['seoul', '서울'], ['busan', '부산'], ['incheon', '인천'], ['daegu', '대구'], ['daejeon', '대전'], ['gwangju', '광주'], ['ulsan', '울산'], ['sejong', '세종'], ['suwon', '수원'], ['cheongju', '청주'], ['chungju', '충주'], ['cheonan', '천안'], ['jeonju', '전주'], ['changwon', '창원'], ['pohang', '포항'], ['chuncheon', '춘천'], ['wonju', '원주'], ['gangneung', '강릉'], ['mokpo', '목포'], ['jeju', '제주']];
  if (lang === 'ko') C = K.map(function (k) { return [k[0], k[1], null, null, 'Asia/Seoul', 'KR']; }).concat(C);
  var home = { nl: ['NL', 'BE'], de: ['DE', 'AT', 'CH'], ko: ['KR'], en: ['GB', 'IE', 'US', 'CA', 'AU', 'NZ'] }[lang] || ['GB'];
  C = C.filter(function (c) { return home.indexOf(c[5]) >= 0; }).concat(C.filter(function (c) { return home.indexOf(c[5]) < 0; }));
  var OKTZ = /^(Europe\/(?!Istanbul|Moscow|Minsk|Simferopol|Volgograd|Samara|Saratov|Kirov|Ulyanovsk|Astrakhan|Kaliningrad)|America\/|Australia\/|Pacific\/Auckland)/;
  function mem(k, v) { try { if (v === undefined) return localStorage.getItem('sh-' + k); localStorage.setItem('sh-' + k, v); } catch (e) { return null; } }
  function f(s, v) { return s.replace('%s', v); }
  var q = new URLSearchParams(location.search), tzHere = ''; try { tzHere = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { }
  function has(id) { return C.some(function (c) { return c[0] === id; }); }
  var place = q.get('city') || mem('place'); if (!has(place)) { var m = C.filter(function (c) { return c[4] === tzHere; })[0]; place = m && home.indexOf(m[5]) >= 0 ? m[0] : C[0][0]; }
  var st = { run: mem('run') || 'wash', face: mem('face') || 'S', tilt: mem('tilt') || (lang === 'nl' ? 'roof' : lang === 'ko' ? 'up' : lang === 'de' ? 'up' : 'roof'), size: +(mem('size') || (lang === 'nl' ? 3000 : 800)), geo: null };
  var LEN = { wash: 2, dish: 3, dry: 2, bike: 4 }, TILT = { roof: 35, flat: 10, up: 90 }, FACE = { S: 180, SE: 135, SW: 225, E: 90, W: 270 };
  if (!LEN[st.run]) st.run = 'wash'; if (!TILT[st.tilt]) st.tilt = 'roof'; if (!FACE[st.face] && st.face !== 'EW') st.face = 'S';

  function wall(t, tz) { var o = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(t)).forEach(function (p) { o[p.type] = p.value; }); return { d: o.year + '-' + o.month + '-' + o.day, h: +o.hour, m: +o.minute }; }
  function midnight(t, tz) { var w = wall(t, tz); return Math.floor(t / 60000) * 60000 - (w.h * 60 + w.m) * 60000; }

  // ---- sky
  var kr = null;
  function skyKR(id) {
    return (kr || (kr = fetch('/honest-air-data/v1/c/KR.json').then(function (r) { if (!r.ok) throw r.status; return r.json(); }))).then(function (j) {
      var c = j.cities.filter(function (x) { return x.id === id; })[0]; if (!c || !c.wx || !c.wx.days) throw 'none';
      var W = { 0: .08, 1: .35, 2: .6, 3: .95 }, by = {}; c.wx.days.forEach(function (d) { by[d.d] = d.wmo; }); var now = wall(Date.now(), c.tz).d; if (by[now] == null) by[now] = c.wx.wmo;
      return { lat: c.lat, lon: c.lon, kr: true, at: function (t) { var w = by[wall(t, c.tz).d]; return w == null ? null : W[w] != null ? W[w] : w < 50 ? .92 : 1; }, wet: function (t) { var w = by[wall(t, c.tz).d]; return w >= 51; } };
    });
  }
  function sky(lat, lon) {
    var k = lat.toFixed(2) + ',' + lon.toFixed(2), old = null; try { old = JSON.parse(sessionStorage.getItem('sh-' + k)); } catch (e) { }
    var get = old && old.x > Date.now() ? Promise.resolve(old) : fetch('https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=' + lat.toFixed(2) + '&lon=' + lon.toFixed(2)).then(function (r) {
      if (!r.ok) throw r.status; var x = Date.parse(r.headers.get('expires')) || Date.now() + 18e5;
      return r.json().then(function (j) {
        var o = { x: x, c: {}, w: {} }; j.properties.timeseries.forEach(function (s) { var d = s.data.instant.details, n = s.data.next_1_hours, t = Date.parse(s.time); if (!n && !s.data.next_6_hours) return; o.c[t] = +E.veil({ all: d.cloud_area_fraction / 100, low: d.cloud_area_fraction_low == null ? null : d.cloud_area_fraction_low / 100, mid: (d.cloud_area_fraction_medium || 0) / 100, high: (d.cloud_area_fraction_high || 0) / 100 }).toFixed(3); if (n && n.details && n.details.precipitation_amount > .1) o.w[t] = 1; });
        try { sessionStorage.setItem('sh-' + k, JSON.stringify(o)); } catch (e) { } return o;
      });
    });
    return get.then(function (o) { var ks = Object.keys(o.c).map(Number).sort(function (a, b) { return a - b; });
      return { lat: lat, lon: lon, at: function (t) { if (o.c[t] != null) return o.c[t]; if (t < ks[0]) return ks[0] - t < 30 * H ? o.c[ks[0]] : null; for (var i = 1; i < ks.length; i++) if (ks[i] >= t) return ks[i] - ks[i - 1] > 7 * H ? null : o.c[ks[i - 1]] + (o.c[ks[i]] - o.c[ks[i - 1]]) * (t - ks[i - 1]) / (ks[i] - ks[i - 1]); return null; }, wet: function (t) { return !!o.w[t]; } }; });
  }

  // ---- numbers
  function day(sk, t0) { // 24 values 0..1 of full panel power
    var v = [], south = sk.lat < 0, tl = TILT[st.tilt];
    for (var h = 0; h < 24; h++) { var t = t0 + h * H, c0 = sk.at(t), c1 = sk.at(t + H); if (c0 == null) { v.push(null); continue; }
      var fs = st.face === 'EW' ? [90, 270] : [south ? (540 - FACE[st.face]) % 360 : FACE[st.face]], m = 0; fs.forEach(function (a) { m += E.hour(t, sk.lat, sk.lon, c0, c1, a, tl) / fs.length; });
      if (sk.wet(t)) m *= .6; v.push(Math.min(1, m / 1000 * .9)); } return v;
  }
  window.SHday = day;

  // ---- page
  var css = document.createElement('style'); css.textContent =
    '#sh{margin:18px 0 28px;--sun:#FFC63D}.shr{display:flex;gap:8px;margin-bottom:12px}.shr button{flex:none}.shr select{flex:0 1 auto;min-width:0}.shr select,.shr button{font:inherit;font-weight:700;padding:10px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;max-width:100%}.shr button svg{vertical-align:-3px;margin-right:6px}' +
    '.shc{border-radius:28px;overflow:hidden;color:#fff;padding:20px 20px 18px;position:relative;transition:background .6s}.shg{display:grid;gap:18px;align-items:center}@media(min-width:680px){.shg{grid-template-columns:300px 1fr;padding:6px 10px}}.shd{width:min(300px,82vw);margin:0 auto;display:block}.sht small{display:block;font-weight:700;opacity:.92;font-size:.95rem}.sht b{display:block;font-size:clamp(2.1rem,8.6vw,3.3rem);line-height:1.12;letter-spacing:-1.2px;margin:4px 0 10px;font-variant-numeric:tabular-nums}.sht em{display:inline-block;font-style:normal;font-weight:800;background:rgba(255,255,255,.92);color:#14314F;border-radius:14px;padding:8px 14px}.sht p{margin:12px 0 0;font-weight:600;opacity:.95}' +
    '.sha{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0 0}.sha button{all:unset;cursor:pointer;font-weight:700;font-size:.92rem;padding:8px 13px;border-radius:13px;background:rgba(255,255,255,.17);color:#fff}.sha button[aria-pressed=true]{background:#fff;color:#14314F}.sha button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.shb{background:var(--card);border-radius:24px;padding:16px 16px 12px;margin-top:12px}.shb h3{display:flex;justify-content:space-between;gap:10px;margin:2px 4px 8px!important;font-size:1rem}.shb h3 span{color:var(--mut);font-weight:600}.shx{display:flex;align-items:flex-end;gap:3px;height:92px}.shx i{flex:1;border-radius:6px 6px 3px 3px;background:var(--line);min-height:3px;position:relative}.shx i.b{background:linear-gradient(#FFD45E,#FF9F1C)}.shx i.n:after{content:"";position:absolute;left:50%;top:-9px;width:6px;height:6px;margin-left:-3px;border-radius:3px;background:var(--fg)}.shl{display:flex;gap:3px;font-size:.72rem;color:var(--mut);margin:4px 0 12px}.shl u{flex:1;text-align:center;text-decoration:none;white-space:nowrap;overflow:visible}' +
    '.shs{display:grid;gap:10px;grid-template-columns:1fr 1fr;margin-top:12px}@media(min-width:680px){.shs{grid-template-columns:repeat(3,1fr)}}.shs label{font-size:.82rem;color:var(--mut);font-weight:700}.shs select{display:block;width:100%;margin-top:4px;font:inherit;font-weight:700;color:var(--fg);padding:10px 12px;border-radius:13px;border:1px solid var(--line);background:var(--card)}.shn{font-size:.82rem;color:var(--mut);margin:12px 4px 0}' +
    '@keyframes shspin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.shspin{animation:none!important}}';
  document.head.appendChild(css);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function opts(o, v) { return Object.keys(o).map(function (k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + esc(o[k]) + '</option>'; }).join(''); }
  function arc(cx, cy, r0, r1, a0, a1) { var P = function (r, a) { a = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); }; return 'M' + P(r0, a0) + 'L' + P(r1, a0) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + P(r1, a1) + 'L' + P(r0, a1) + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + P(r0, a0) + 'Z'; }
  /** the washing machine door: 24 hours around it (noon on top), sky and laundry inside */
  function dial(v, w, now, power, up) {
    var s = '', max = Math.max.apply(null, v.concat(.01));
    for (var h = 0; h < 24; h++) { var a = (h - 12) * 15, x = (v[h] || 0) / max, inb = w && h >= w[0] && h < w[1]; s += '<path d="' + arc(150, 150, inb ? 110 : 114, (inb ? 142 : 119 + 15 * x), a + 1.1, a + 13.9) + '" fill="' + (inb ? 'url(#shb)' : v[h] > .004 ? 'rgba(255,221,130,' + (.25 + .6 * x).toFixed(2) + ')' : 'rgba(255,255,255,.13)') + '"/>'; }
    [6, 12, 18, 0].forEach(function (h) { if ((v[h] || 0) / max > .3 || (w && h >= w[0] - 1 && h <= w[1])) return; var a = ((h - 12) * 15 - 90) * Math.PI / 180; s += '<text x="' + (150 + 133 * Math.cos(a)).toFixed(1) + '" y="' + (154.5 + 133 * Math.sin(a)).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff" opacity=".7">' + S.tick(h) + '</text>'; });
    if (now != null) { var n = ((now - 12) * 15 - 90) * Math.PI / 180; s += '<circle cx="' + (150 + 104 * Math.cos(n)).toFixed(1) + '" cy="' + (150 + 104 * Math.sin(n)).toFixed(1) + '" r="5.5" fill="#fff" stroke="#14314F" stroke-width="2"/>'; }
    var spin = up && power > .02 ? Math.max(2.2, 13 - 26 * power) : 0, g = up ? ['#8FD3FF', '#3C93E8'] : ['#2B3F66', '#16233F'];
    var holes = ''; for (var k = 0; k < 22; k++) { var ha = k * 2.39996, hr = 14 * Math.sqrt(k + .6); holes += '<circle cx="' + (150 + hr * Math.cos(ha)).toFixed(1) + '" cy="' + (150 + hr * Math.sin(ha)).toFixed(1) + '" r="2.1" fill="#fff" opacity=".2"/>'; }
    var wear = function (x, y, a, k, d, c) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + k + ')" d="' + d + '" fill="' + c + '" stroke="#14314F" stroke-opacity=".16" stroke-width="1"/>'; };
    var TEE = 'M-21-13L-8-20C-5-14 5-14 8-20L21-13L16-1L10-4V19Q0 21-10 19V-4L-16-1Z', SOCK = 'M-6-19H7V1C7 6 13 8 16 12C19 17 14 22 8 20L-3 14C-6 12-6 9-6 4Z', SHORT = 'M-14-13H14L17 14Q10 17 3 14L0 1L-3 14Q-10 17-17 14Z';
    var cloth = '<g' + (spin ? ' class="shspin" style="transform-origin:150px 150px;animation:shspin ' + spin.toFixed(1) + 's linear infinite"' : '') + '>' + holes + wear(131, 139, -18, 1.5, TEE, '#fff') + wear(182, 178, 28, 1.25, SHORT, '#FFC63D') + wear(184, 122, 205, 1.15, SOCK, '#FF8E7E') + wear(128, 194, 74, 1.05, SOCK, '#5CE0B8') + '</g>';
    return '<svg class="shd" viewBox="0 0 300 293" role="img" aria-label="' + esc(w ? S.span(w[0], w[1]) : S.weak) + '"><defs><linearGradient id="shb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FF9F1C"/></linearGradient><radialGradient id="shs" cx=".5" cy=".3" r=".9"><stop offset="0" stop-color="' + g[0] + '"/><stop offset="1" stop-color="' + g[1] + '"/></radialGradient><clipPath id="shk"><circle cx="150" cy="150" r="82"/></clipPath></defs>' + s +
      '<circle cx="150" cy="150" r="96" fill="#F3F7FB"/><circle cx="150" cy="150" r="87" fill="#BCCBDB"/><rect x="235.5" y="135" width="7" height="30" rx="3.5" fill="#BCCBDB"/><g clip-path="url(#shk)"><rect x="60" y="60" width="180" height="180" fill="url(#shs)"/>' + (up ? '<circle cx="150" cy="98" r="15" fill="#FFE27A" opacity="' + (.25 + .75 * Math.min(1, power * 1.6)).toFixed(2) + '"/>' : '<circle cx="176" cy="100" r="10" fill="#DCE6F5"/><circle cx="180" cy="96" r="9" fill="#24365B"/>') + '' + cloth + '<path d="M60 184c18-9 30-9 45 0s30 9 45 0 30-9 45 0 30 9 45 0v70H60z" fill="' + (up ? '#CFEBFF' : '#8FA6CF') + '" opacity=".42"/><circle cx="120" cy="206" r="4" fill="#fff" opacity=".55"/><circle cx="133" cy="217" r="2.6" fill="#fff" opacity=".5"/><circle cx="171" cy="211" r="3.2" fill="#fff" opacity=".5"/>' + '</g><path d="M96 118a64 64 0 0 1 34-28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/></svg>';
  }
  var ICO = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"/></svg>';
  var SHR = '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" style="margin:0"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 15V3.5M7.5 7.5L12 3l4.5 4.5M5 12.5V20h14v-7.5"/></svg>';
  function win(v, n, from) { var a = v.map(function (x) { return x || 0; }), hi = Math.max.apply(null, a); if (v.some(function (x, h) { return x == null && h > 8 && h < 18; }) || hi < .012) return null; var b = E.best(a, n, from, 24); return b && b.mean > 0 ? { a: b.i, b: b.i + n, m: b.mean } : null; }
  function bars(v, w, now) { var hi = .001, a = 24, z = 0; v.forEach(function (x, h) { if (x > .004) { a = Math.min(a, h); z = Math.max(z, h); } hi = Math.max(hi, x || 0); }); if (a > z) { a = 8; z = 17; } a = Math.max(0, a - 1); z = Math.min(23, z + 1); return { a: a, z: z, html: function (top) { var o = '', l = ''; for (var h = a; h <= z; h++) { var on = w && h >= w.a && h < w.b; o += '<i class="' + (on ? 'b' : '') + (now === h ? ' n' : '') + '" style="height:' + Math.max(3, Math.round(100 * (v[h] || 0) / top)) + '%" title="' + esc(S.hr(h) + ' · ' + f(S.full, Math.round((v[h] || 0) * 100))) + '"></i>'; l += '<u>' + ((h - a) % (z - a > 11 ? 3 : 2) ? '' : S.tick(h)) + '</u>'; } return '<div class="shx">' + o + '</div><div class="shl" aria-hidden="true">' + l + '</div>'; } }; }
  function times(x) { return x >= 9.95 ? String(Math.round(x)) : x.toFixed(1).replace('.', lang === 'nl' || lang === 'de' ? ',' : '.'); }
  function watt(m) { var w = m * st.size; if (st.size <= 2000) w = Math.min(w, 800); w = w < 100 ? Math.round(w / 10) * 10 : Math.round(w / 50) * 50; return w >= 1000 && (lang === 'en' || lang === 'ko') ? w.toLocaleString('en-US') : w >= 1000 ? String(w).replace(/(\d)(\d{3})$/, '$1.$2') : String(w); }
  var last = null;
  function draw(sk, c) {
    last = [sk, c]; var now = Date.now() + (window.SHshift || 0), tz = c[4], t0 = midnight(now, tz), hNow = (now - t0) / H, n = LEN[st.run], d0 = day(sk, t0), d1 = day(sk, midnight(t0 + 36 * H, tz));
    var w0 = win(d0, n, 0), left = win(d0, n, Math.floor(hNow)), w1 = win(d1, n, 0), pNow = d0[Math.floor(hNow)] || 0, up = pNow > .003, big, lab, pill, show = d0, ring = w0, nowH = hNow;
    var weak = !w0 || w0.m < .07, weak1 = !w1 || w1.m < .07, avgNow = 0; for (var i = 0; i < n; i++) avgNow += (d0[Math.floor(hNow) + i] || 0) / n;
    var over = !left || (w0 && left.m < w0.m * .45 && hNow > w0.a);
    if (over && w1 && !(weak && up)) { show = d1; ring = w1; nowH = null; lab = weak1 ? S.tom : S.bestT; big = weak1 ? S.any : S.span(w1.a, w1.b); pill = weak1 ? S.weakT : up ? S.gone : S.night; if (weak1) ring = null; }
    else if (weak) { lab = S.today; big = S.any; pill = S.weak; ring = null; }
    else { var w = left && hNow > w0.a + .5 ? left : w0; ring = w; lab = S.best; big = S.span(w.a, w.b); pill = avgNow >= w.m * .85 ? S.good : f(S.soon, S.hr(w.a)); }
    var m0 = d0.reduce(function (a, x) { return a + (x || 0); }, 0), m1 = d1.reduce(function (a, x) { return a + (x || 0); }, 0), r = m1 / Math.max(m0, .01), cmp = r > 1.25 ? f(S.more, times(r)) : r < .8 && !(over) ? f(S.less, times(1 / Math.max(r, .01))) : S.same;
    var str = ring ? ring.m : 0, bg = !up ? 'linear-gradient(160deg,#1B2C52,#0F1A33)' : str > .3 ? 'linear-gradient(160deg,#2E86E0,#1B5FB8)' : str > .1 ? 'linear-gradient(160deg,#4B86B8,#2C5F8E)' : 'linear-gradient(160deg,#647A90,#465A6E)';
    var top = Math.max.apply(null, d0.concat(d1).map(function (x) { return x || 0; }).concat(.22)), b0 = bars(d0, weak ? null : w0, Math.floor(hNow)), b1 = bars(d1, weak1 ? null : w1, null), a = Math.min(b0.a, b1.a);
    var faces = sk.lat < 0 && S.facesS ? S.facesS : S.faces;
    box.innerHTML = '<div class="shr"><select aria-label="' + esc(S.place) + '" id="shp">' + (st.geo ? '<option value="@" selected>' + esc(S.here) + '</option>' : '') + C.map(function (x) { return '<option value="' + x[0] + '"' + (!st.geo && x[0] === c[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>' + (navigator.geolocation && OKTZ.test(tzHere) ? '<button id="shh" type="button">' + ICO + esc(S.here) + '</button>' : '') + '<button id="shq" type="button" aria-label="' + esc(S.share) + '">' + SHR + '</button></div>' +
      '<div class="shc" style="background:' + bg + '"><div class="shg">' + dial(show, ring ? [ring.a, ring.b] : null, nowH, pNow, up) + '<div class="sht" aria-live="polite"><small>' + esc((st.geo ? S.here : c[1]) + ' · ' + lab) + '</small><b>' + esc(big) + '</b><em>' + esc(pill) + '</em>' + (ring ? '<p>' + esc(f(S.about, watt(ring.m)) + ' · ' + cmp) + '</p>' : '<p>' + esc(cmp) + '</p>') +
      '<div class="sha" role="group">' + Object.keys(S.run).map(function (k) { return '<button type="button" data-run="' + k + '" aria-pressed="' + (k === st.run) + '">' + esc(S.run[k]) + '</button>'; }).join('') + '</div></div></div></div>' +
      '<div class="shb"><h3>' + esc(S.today) + '<span>' + esc(!weak ? S.span(w0.a, w0.b) : S.any) + '</span></h3>' + b0.html(top) + '<h3>' + esc(S.tom) + '<span>' + esc(!weak1 ? S.span(w1.a, w1.b) : S.any) + '</span></h3>' + b1.html(top) + '</div>' +
      '<div class="shs"><label>' + esc(S.face) + '<select data-k="face">' + opts(faces, st.face) + '</select></label><label>' + esc(S.tilt) + '<select data-k="tilt">' + opts(S.tilts, st.tilt) + '</select></label><label>' + esc(S.size) + '<select data-k="size">' + [400, 800, 1600, 3000, 4000, 6000, 8000, 10000].map(function (x) { return '<option value="' + x + '"' + (x === st.size ? ' selected' : '') + '>' + (x < 2000 ? x + ' W' : x / 1000 + ' kW') + '</option>'; }).join('') + '</select></label></div>' +
      '<p class="shn">' + esc(sk.kr && S.srcKR ? S.srcKR : S.src) + '</p>';
    document.getElementById('shp').onchange = function () { st.geo = null; place = this.value; mem('place', place); go(); };
    var hb = document.getElementById('shh'); if (hb) hb.onclick = function () { navigator.geolocation.getCurrentPosition(function (p) { st.geo = [p.coords.latitude, p.coords.longitude]; go(); }, function () { note(S.deny); }, { maximumAge: 6e5, timeout: 12000 }); };
    document.getElementById('shq').onclick = function () { var u = location.origin + location.pathname + (st.geo ? '' : '?city=' + c[0]), me = this; if (navigator.share) navigator.share({ title: document.title, url: u }).catch(function () { }); else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { me.innerHTML = esc(S.copied); }); };
    [].forEach.call(box.querySelectorAll('[data-run]'), function (b) { b.onclick = function () { st.run = b.getAttribute('data-run'); mem('run', st.run); draw(sk, c); }; });
    [].forEach.call(box.querySelectorAll('.shs select'), function (s) { s.onchange = function () { var k = s.getAttribute('data-k'); st[k] = k === 'size' ? +s.value : s.value; mem(k, s.value); draw(sk, c); }; });
  }
  function note(t) { var p = box.querySelector('.shn'); if (p) p.textContent = t; else box.innerHTML = '<p class="shn">' + esc(t) + '</p>'; }
  function go() {
    var c = st.geo ? ['@', S.here, st.geo[0], st.geo[1], tzHere, ''] : C.filter(function (x) { return x[0] === place; })[0];
    if (!last) box.innerHTML = '<p class="shn">' + esc(S.load) + '</p>';
    (c[5] === 'KR' ? skyKR(c[0]) : (window.SHsky || sky)(c[2], c[3])).then(function (sk) { draw(sk, c); }).catch(function () { note(S.err); });
  }
  go(); setInterval(function () { if (last && !document.hidden) draw(last[0], last[1]); }, 3e5);
})();
