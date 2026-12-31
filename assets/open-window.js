/* Not Fine on the web: "is now a good time?" The same rules as the app (Can.kt 0.8.0), over our public hourly feed.
   No tracking, no location: the city comes from ?city=, the last choice on this device, or the time zone.
   v4j: about 4,300 places instead of 108. The first screen needs none of that: the list is a file of ours that is fetched when someone
   searches or opens a link to one of the others (the app shares such links). */
(function () {
  var box = document.getElementById('ow');
  if (!box) return;
  var C = [["seoul","Seoul","KR","Asia/Seoul","서울",3],["busan","Busan","KR","Asia/Seoul","부산",8],["incheon","Incheon","KR","Asia/Seoul","인천",2],["daegu","Daegu","KR","Asia/Seoul","대구",10],["daejeon","Daejeon","KR","Asia/Seoul","대전",5],["gwangju","Gwangju","KR","Asia/Seoul","광주",0],["ulsan","Ulsan","KR","Asia/Seoul","울산",9],["sejong","Sejong","KR","Asia/Seoul","세종",5],["suwon","Suwon","KR","Asia/Seoul","수원",6],["seongnam","Seongnam","KR","Asia/Seoul","성남",6],["goyang","Goyang","KR","Asia/Seoul","고양",3],["uijeongbu","Uijeongbu","KR","Asia/Seoul","의정부",7],["pyeongtaek","Pyeongtaek","KR","Asia/Seoul","평택",6],["cheongju","Cheongju","KR","Asia/Seoul","청주",5],["chungju","Chungju","KR","Asia/Seoul","충주",11],["cheonan","Cheonan","KR","Asia/Seoul","천안",5],["jeonju","Jeonju","KR","Asia/Seoul","전주",4],["gunsan","Gunsan","KR","Asia/Seoul","군산",1],["changwon","Changwon","KR","Asia/Seoul","창원",9],["jinju","Jinju","KR","Asia/Seoul","진주",8],["pohang","Pohang","KR","Asia/Seoul","포항",10],["andong","Andong","KR","Asia/Seoul","안동",10],["chuncheon","Chuncheon","KR","Asia/Seoul","춘천",7],["wonju","Wonju","KR","Asia/Seoul","원주",6],["gangneung","Gangneung","KR","Asia/Seoul","강릉",11],["mokpo","Mokpo","KR","Asia/Seoul","목포",0],["yeosu","Yeosu","KR","Asia/Seoul","여수",4],["jeju","Jeju","KR","Asia/Seoul","제주",0],["tokyo","Tokyo","JP","Asia/Tokyo","도쿄",6],["osaka","Osaka","JP","Asia/Tokyo","오사카",3],["beijing","Beijing","CN","Asia/Shanghai","베이징",3],["shanghai","Shanghai","CN","Asia/Shanghai","상하이",4],["hong-kong","Hong Kong","HK","Asia/Hong_Kong","홍콩",0],["taipei","Taipei","TW","Asia/Taipei","타이베이",0],["bangkok","Bangkok","TH","Asia/Bangkok","방콕",0],["chiang-mai","Chiang Mai","TH","Asia/Bangkok","치앙마이",0],["hanoi","Hanoi","VN","Asia/Ho_Chi_Minh","하노이",0],["ho-chi-minh-city","Ho Chi Minh City","VN","Asia/Ho_Chi_Minh","호찌민",0],["jakarta","Jakarta","ID","Asia/Jakarta","자카르타",0],["surabaya","Surabaya","ID","Asia/Jakarta","수라바야",0],["manila","Manila","PH","Asia/Manila","마닐라",0],["kuala-lumpur","Kuala Lumpur","MY","Asia/Kuala_Lumpur","쿠알라룸푸르",0],["singapore","Singapore","SG","Asia/Singapore","싱가포르",0],["delhi","Delhi","IN","Asia/Kolkata","델리",7],["mumbai","Mumbai","IN","Asia/Kolkata","뭄바이",0],["kolkata","Kolkata","IN","Asia/Kolkata","콜카타",12],["bengaluru","Bengaluru","IN","Asia/Kolkata","벵갈루루",4],["lahore","Lahore","PK","Asia/Karachi","라호르",1],["karachi","Karachi","PK","Asia/Karachi","카라치",0],["dhaka","Dhaka","BD","Asia/Dhaka","다카",0],["kathmandu","Kathmandu","NP","Asia/Kathmandu","카트만두",0],["dubai","Dubai","AE","Asia/Dubai","두바이",0],["cairo","Cairo","EG","Africa/Cairo","카이로",0],["lagos","Lagos","NG","Africa/Lagos","라고스",0],["nairobi","Nairobi","KE","Africa/Nairobi","나이로비",0],["johannesburg","Johannesburg","ZA","Africa/Johannesburg","요하네스버그",1],["istanbul","Istanbul","TR","Europe/Istanbul","이스탄불",0],["tehran","Tehran","IR","Asia/Tehran","테헤란",0],["moscow","Moscow","RU","Europe/Moscow","모스크바",1],["warsaw","Warsaw","PL","Europe/Warsaw","바르샤바",1],["paris","Paris","FR","Europe/Paris","파리",1],["london","London","GB","Europe/London","런던",2],["berlin","Berlin","DE","Europe/Berlin","베를린",3],["madrid","Madrid","ES","Europe/Madrid","마드리드",3],["rome","Rome","IT","Europe/Rome","로마",3],["new-york","New York","US","America/New_York","뉴욕",14],["los-angeles","Los Angeles","US","America/Los_Angeles","로스앤젤레스",0],["chicago","Chicago","US","America/Chicago","시카고",11],["toronto","Toronto","CA","America/Toronto","토론토",1],["mexico-city","Mexico City","MX","America/Mexico_City","멕시코시티",1],["bogota","Bogotá","CO","America/Bogota","보고타",0],["lima","Lima","PE","America/Lima","리마",0],["santiago","Santiago","CL","America/Santiago","산티아고",0],["sao-paulo","São Paulo","BR","America/Sao_Paulo","상파울루",2],["rio-de-janeiro","Rio de Janeiro","BR","America/Sao_Paulo","리우데자네이루",2],["buenos-aires","Buenos Aires","AR","America/Argentina/Buenos_Aires","부에노스아이레스",0],["sydney","Sydney","AU","Australia/Sydney","시드니",0],["abuja","Abuja","NG","Africa/Lagos","아부자",1],["kano","Kano","NG","Africa/Lagos","카노",1],["cape-town","Cape Town","ZA","Africa/Johannesburg","케이프타운",0],["addis-ababa","Addis Ababa","ET","Africa/Addis_Ababa","아디스아바바",0],["kinshasa","Kinshasa","CD","Africa/Kinshasa","킨샤사",0],["dar-es-salaam","Dar es Salaam","TZ","Africa/Dar_es_Salaam","다르에스살람",0],["kampala","Kampala","UG","Africa/Kampala","캄팔라",0],["kigali","Kigali","RW","Africa/Kigali","키갈리",0],["accra","Accra","GH","Africa/Accra","아크라",0],["abidjan","Abidjan","CI","Africa/Abidjan","아비장",0],["dakar","Dakar","SN","Africa/Dakar","다카르",0],["bamako","Bamako","ML","Africa/Bamako","바마코",0],["ouagadougou","Ouagadougou","BF","Africa/Ouagadougou","와가두구",0],["niamey","Niamey","NE","Africa/Niamey","니아메",0],["ndjamena","N'Djamena","TD","Africa/Ndjamena","은자메나",0],["douala","Douala","CM","Africa/Douala","두알라",0],["luanda","Luanda","AO","Africa/Luanda","루안다",0],["lusaka","Lusaka","ZM","Africa/Lusaka","루사카",0],["harare","Harare","ZW","Africa/Harare","하라레",0],["maputo","Maputo","MZ","Africa/Maputo","마푸투",0],["antananarivo","Antananarivo","MG","Indian/Antananarivo","안타나나리보",0],["casablanca","Casablanca","MA","Africa/Casablanca","카사블랑카",0],["algiers","Algiers","DZ","Africa/Algiers","알제",0],["tunis","Tunis","TN","Africa/Tunis","튀니스",0],["lyon","Lyon","FR","Europe/Paris","리옹",2],["marseille","Marseille","FR","Europe/Paris","마르세유",2],["amman","Amman","JO","Asia/Amman","암만",0],["beirut","Beirut","LB","Asia/Beirut","베이루트",0],["baghdad","Baghdad","IQ","Asia/Baghdad","바그다드",0],["kabul","Kabul","AF","Asia/Kabul","카불",0],["kyiv","Kyiv","UA","Europe/Kyiv","키이우",1]];
  var ko = (document.documentElement.lang || 'en').slice(0, 2) === 'ko';
  var FEED = '/honest-air-data/', H = 3600000, YES = 0, SHORT = 1, NO = 2;
  var S = ko ? {
    title: '지금 해도 될까?', city: '동네나 도시 찾기', hint: '동네나 도시 이름', nil: '찾는 곳이 없어요. 가까운 시·군·구나 큰 도시 이름을 넣으면 나와요.', load: '불러오는 중이에요', none: '지금은 이곳의 측정값이 없어요.', err: '자료를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.',
    x: function (v) { return v + '배'; }, of: function (v) { return 'WHO 하루 권고치의 ' + v + '배'; }, aqi: '미국 AQI ', kr: '에어코리아 ',
    grades: ['최고', '좋음', '양호', '보통', '나쁨', '상당히 나쁨', '매우 나쁨', '최악'], krg: ['좋음', '보통', '나쁨', '매우 나쁨'],
    yes: '좋아요', until: '%s까지 좋아요', short: '짧게만', min: '%s분만', open: '활짝 열면 %s분이면 돼요', dry: '보통 집 안보다 밖이 건조해서 습기가 빠져요', from: '%s부터 좋아요', fromT: '내일 %s부터 좋아요', no: '지금은 안 돼요', noDay: '오늘은 안 돼요', least: '그나마 %s', leastT: '그나마 내일 %s', leastN: '지금이 그나마 나아요',
    act: { window: '창문 열기', run: '밖에서 운동', kids: '아이랑 외출', laundry: '빨래 널기', walk: '산책', dog: '강아지 산책', bike: '자전거', car: '세차' },
    wx: ['맑음', '흐림', '안개', '이슬비', '비', '눈', '소나기', '뇌우'], now: '지금 %s', at: '%s부터', feels: '체감 %s', temp: '기온 %s', model: '모델 추정', limited: '이 나라는 현지 규정에 따라 예보나 날씨를 보여 주지 않아요.',
    station: '측정소', near: '가까운 측정소로 보정한 모델', mod: '모델 값', km: ' km', reading: '%s 측정', src: '자료', more: '칸을 누르면 시간별로 보여요.', share: '공유', copied: '주소를 복사했어요', hour: function (h, m) { return m ? pad(h) + ':' + pad(m) : h + '시'; }
  } : {
    title: 'Is now a good time?', city: 'Find a city or district', hint: 'City or district', nil: 'No match. A bigger city nearby should be on the list.', load: 'Loading', none: 'There is no reading for this place right now.', err: 'The data did not load. Please try again in a moment.',
    x: function (v) { return v + '×'; }, of: function (v) { return v + '× the WHO 24-hour guideline'; }, aqi: 'US AQI ', kr: 'AirKorea ',
    grades: ['Excellent', 'Good', 'Okay', 'Fair', 'Poor', 'Bad', 'Very bad', 'Worst'], krg: ['Good', 'Moderate', 'Unhealthy', 'Very unhealthy'],
    yes: 'Good now', until: 'Good until %s', short: 'Keep it short', min: 'Only %s min', open: 'Wide open, %s minutes is enough', dry: 'Drier outside than in most homes, so damp goes out', from: 'Good from %s', fromT: 'Good from %s tomorrow', no: 'Not now', noDay: 'Not today', least: 'Least bad at %s', leastT: 'Least bad at %s tomorrow', leastN: 'Least bad right now',
    act: { window: 'Open windows', run: 'Outdoor workout', kids: 'Out with kids', laundry: 'Hang laundry', walk: 'Take a walk', dog: 'Walk the dog', bike: 'Bike ride', car: 'Wash the car' },
    wx: ['Clear', 'Cloudy', 'Fog', 'Drizzle', 'Rain', 'Snow', 'Showers', 'Thunderstorm'], now: '%s now', at: 'from %s', feels: 'feels %s', temp: 'Temperature %s', model: 'model estimate', limited: 'Local rules leave forecasts or weather off for this country.',
    station: 'station', near: 'model fitted to a nearby station', mod: 'model value', km: ' km', reading: 'read %s', src: 'Data', more: 'Tap a tile for its day, hour by hour.', share: 'Share', copied: 'Link copied', hour: function (h, m) { return pad(h) + ':' + pad(m); }
  };
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function f(s, a) { return s.replace('%s', a); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---- the app's rules
  var CUTS = [0.5, 1, 4 / 3, 5 / 3, 2.5, 10 / 3, 5];
  function ratio(a, b) { return Math.max((a || 0) / 15, (b || 0) / 45); }
  function grade(r) { var i = 0; while (i < 7 && r > CUTS[i]) i++; return i; }
  function aqi1(c, lo, hi) {
    var L = [0, 51, 101, 151, 201, 301], U = [50, 100, 150, 200, 300, 500];
    for (var i = 0; i < 6; i++) if (c <= hi[i]) { var x = Math.max(c, lo[i]); return Math.floor((U[i] - L[i]) * (x - lo[i]) / (hi[i] - lo[i]) + L[i] + 0.5); }
    return 501;
  }
  function usAqi(a, b) {
    var v = [];
    if (a != null) v.push(aqi1(Math.floor(a * 10 + 1e-6) / 10, [0, 9.1, 35.5, 55.5, 125.5, 225.5], [9, 35.4, 55.4, 125.4, 225.4, 325.4]));
    if (b != null) v.push(aqi1(Math.floor(b + 1e-6), [0, 55, 155, 255, 355, 425], [54, 154, 254, 354, 424, 604]));
    return v.length ? Math.max.apply(null, v) : null;
  }
  function byAir(id, g) { var t = { window: [2, 6], walk: [3, 5], dog: [3, 6], laundry: [3, 3], car: [7, 7] }[id] || [2, 4]; return g <= t[0] ? YES : g <= t[1] ? SHORT : NO; }
  function awake(id, h) { var t = { window: [5, 23], kids: [7, 20], laundry: [0, 23] }[id] || [5, 22]; return h >= t[0] && h <= t[1]; } // no answer names an hour outside these
  function byTemp(id, t) {
    var r = { window: [-99, -5, 33, 99], kids: [-15, -8, 32, 38], run: [-20, -12, 31, 36], bike: [-20, -12, 31, 36], walk: [-20, -12, 33, 39], dog: [-20, -12, 33, 39] }[id];
    return t == null || !r ? YES : t <= r[0] || t >= r[3] ? NO : t <= r[1] || t >= r[2] ? SHORT : YES;
  }
  function wxIndex(c) { return c <= 1 ? 0 : c <= 3 ? 1 : c === 45 || c === 48 ? 2 : c >= 51 && c <= 57 ? 3 : c >= 61 && c <= 67 ? 4 : (c >= 71 && c <= 77) || c === 85 || c === 86 ? 5 : c >= 80 && c <= 82 ? 6 : c >= 95 ? 7 : 1; }
  function wetCode(c) { var i = wxIndex(c); return i === 5 ? 2 : i === 3 || i === 4 || i === 6 || i === 7 ? 1 : 0; }
  function sunTime(day, lat, lon, rise) { // NOAA, zenith 90.833; day = UTC midnight
    var d = new Date(day), n = Math.round((day - Date.UTC(d.getUTCFullYear(), 0, 1)) / 86400000) + 1, g = 2 * Math.PI / 365 * (n - 0.5), c = Math.cos, s = Math.sin, k = Math.PI / 180;
    var eq = 229.18 * (0.000075 + 0.001868 * c(g) - 0.032077 * s(g) - 0.014615 * c(2 * g) - 0.040849 * s(2 * g));
    var de = 0.006918 - 0.399912 * c(g) + 0.070257 * s(g) - 0.006758 * c(2 * g) + 0.000907 * s(2 * g) - 0.002697 * c(3 * g) + 0.00148 * s(3 * g);
    var x = c(90.833 * k) / (c(lat * k) * c(de)) - Math.tan(lat * k) * Math.tan(de);
    if (x < -1 || x > 1) return null;
    var ha = Math.acos(x) / k;
    return day + (720 - 4 * (lon + (rise ? ha : -ha)) - eq) * 60000;
  }
  function light(t, lat, lon) { // is the next event a sunset?
    var d0 = Math.floor(t / 86400000) * 86400000, best = null, rise = null;
    for (var o = -1; o <= 2; o++) [true, false].forEach(function (r) { var x = sunTime(d0 + o * 86400000, lat, lon, r); if (x != null && x > t && (best == null || x < best)) { best = x; rise = r; } });
    return rise == null ? true : !rise;
  }
  function wall(t, tz) { // the hour, minute and date on the place's clock
    var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(t)).forEach(function (q) { p[q.type] = q.value; });
    return { h: +p.hour, m: +p.minute, d: p.year + '-' + p.month + '-' + p.day };
  }
  /** One city's record, read as the app reads it. */
  function read(r, now) {
    var a = r.air, m = r.model, x = r.wx, lim = r.limits || [], hours = [];
    if (!a) return null;
    var hourNow = Math.floor(now / H) * H;
    if (m && m.pm25) for (var i = 0; i < m.pm25.length; i++) { var t = Date.parse(m.t0) + i * H; if (t < hourNow) continue; if (hours.length === 24) break; hours.push({ t: t, r: ratio(m.pm25[i], (m.pm10 || [])[i]) }); }
    var o = { r: r, lim: lim, src: a.src, at: Date.parse(a.at), pm25: a.pm25, pm10: a.pm10, hours: hours, fit: !!(m && m.fit), tz: r.tz, lat: r.lat, lon: r.lon, kr: a.src === 'station' ? a.kr : null, station: a.station, km: a.dist_km, age: null, wx: null };
    var h0 = m && m.pm25 ? { a: m.pm25[Math.max(0, Math.round((hourNow - Date.parse(m.t0)) / H))], b: (m.pm10 || [])[Math.max(0, Math.round((hourNow - Date.parse(m.t0)) / H))] } : null, age = (now - o.at) / H;
    if (o.src === 'station' && age > 3) { if (a.fit_ok !== false && o.fit && h0 && h0.a != null) { o.src = 'fit'; o.pm25 = h0.a; o.pm10 = h0.b; o.at = hourNow; } else o.age = age; }
    else if (o.src !== 'station' && h0 && h0.a != null) { o.pm25 = h0.a; o.pm10 = h0.b; o.at = hourNow; }
    if (x) { var wh = []; if (x.hours && x.hours.p) for (var j = 0; j < x.hours.p.length; j++) wh.push({ t: Date.parse(x.hours.t0) + j * H, p: +x.hours.p[j] }); o.wx = { hum: x.hum, f: x.feels != null ? x.feels : x.temp, t: x.temp, max: x.tmax, code: x.wmo, src: x.src, hours: wh, days: x.days || [] }; }
    o.ratio = ratio(o.pm25, o.pm10); o.g = grade(o.ratio);
    return o;
  }
  function decide(a) { // the least bad daytime hour when no hour is within the guideline
    if (a.hours.length < 6 || a.lim.indexOf('forecast') >= 0 || !(a.fit || a.src === 'model')) return null;
    if (a.hours.some(function (h) { return h.r <= 1; })) return null;
    var day = a.hours.filter(function (h) { var w = wall(h.t, a.tz).h; return w >= 6 && w <= 21; }), b = null;
    day.forEach(function (h) { if (!b || h.r < b.r) b = h; });
    return b;
  }
  function say(id, a, now) {
    var w = a.wx, a0 = byAir(id, a.g), out = {}, keys = [];
    if (a.lim.indexOf('forecast') < 0 && a.hours.length >= 6) a.hours.forEach(function (h) { out[h.t] = h.r; keys.push(h.t); });
    var starts = keys.concat(w ? w.hours.map(function (h) { return h.t; }) : []).filter(function (t) { return t <= now && now - t < H; });
    var t0 = starts.length ? Math.max.apply(null, starts) : Math.floor(now / H) * H;
    var near = [0, 1, 2].map(function (k) { return out[t0 + k * H]; }).filter(function (v) { return v != null; });
    var base = near.length ? near.reduce(function (p, q) { return p + q; }, 0) / near.length : 0;
    var own = a.fit || a.src === 'model'; // with no station near, the number now is the model's own
    var sure = base > 0 && keys.filter(function (t) { return t >= t0; }).length >= 6 && (own || byAir(id, grade(base)) === a0);
    function airAt(k) { var r = k === 0 || !sure ? null : out[t0 + k * H]; if (r == null) return a0; if (!own && !(Math.abs(r - base) >= 0.2 && (r <= base * 0.75 || r >= base * 1.33))) return a0; return byAir(id, grade(r)); }
    function wet(t) { return !w ? false : t <= t0 ? wetCode(w.code) > 0 : w.hours.some(function (h) { return h.t < t + H && h.t + H > t && h.p > 0; }); }
    var ice = !!w && w.t != null && w.t <= 0;
    function hourOf(k) { return wall(t0 + k * H, a.tz).h; }
    if (id === 'car') { var soon = wet(t0) || w.hours.some(function (h) { return h.t + H > now && h.p > 0; }) || w.days.slice(0, 2).some(function (d) { return (d.rain_mm || 0) >= 1 || (d.pop || 0) >= 60; }); return { id: id, v: soon || ice ? NO : YES, by: ice && !soon ? 'temp' : 'wet', all: soon, slots: [] }; }
    function at(k) {
      var t = t0 + k * H, v = airAt(k), by = 'air';
      function worse(x, b) { if (x > v) { v = x; by = b; } }
      if (id === 'laundry') { if ([0, 1, 2, 3].some(function (i) { return wet(t + i * H); })) worse(NO, 'wet'); if (!light(Math.max(t, now), a.lat, a.lon) || !light(t + 2 * H, a.lat, a.lon)) worse(NO, 'dark'); if ((w && w.max != null && w.max <= 2) || (ice && (k === 0 || hourOf(k) < 11 || (hourOf(0) >= 11 && hourOf(k) > hourOf(0))))) worse(NO, 'temp'); }
      else if (wet(t)) worse({ window: SHORT, kids: SHORT, walk: SHORT, dog: SHORT }[id] || NO, 'wet');
      return [v, by];
    }
    var heat = byTemp(id, w ? w.f : null), n = 1, hs = [], k;
    if (sure) { n = 0; while (n < 24 && (n === 0 || out[t0 + n * H] != null)) n++; } else if (w) n = 24;
    for (k = 0; k < n; k++) hs.push(at(k));
    var v0 = hs[0][0], by = hs[0][1], turn = -1;
    if (heat > v0) { v0 = heat; by = 'temp'; }
    if (heat === YES) for (k = 1; k < n; k++) { var here = hs[k][0], next = hs[k + 1] ? hs[k + 1][0] : here; if (v0 === YES) { if (here !== YES && next !== YES) { if (id === 'window' || awake(id, hourOf(k))) turn = k; break; } } else if (here === YES && next === YES && awake(id, hourOf(k))) { turn = k; break; } }
    var least = null;
    if (v0 !== YES && turn < 0 && by === 'air' && heat === YES && sure && own && id !== 'laundry') { var d = decide(a); if (d && (v0 === SHORT ? id === 'window' && d.r <= a.ratio * 0.75 : id === 'window' || byAir(id, grade(d.r)) !== NO) && d.t >= t0) least = d.t; }
    if (least === t0) v0 = SHORT;
    var later = v0 === NO && hs.some(function (h, i) { return i > 0 && h[0] < NO && awake(id, hourOf(i)); }); // "not today" only when no waking hour ahead is better
    return { id: id, v: v0, by: by, turn: turn > 0 ? t0 + turn * H : null, turnBy: turn > 0 ? (v0 === YES ? hs[turn][1] : by) : null, least: least,
      all: v0 !== YES && turn < 0 && heat === YES && (sure || (by !== 'air' && !!w)) && n >= 12 && !later,
      slots: heat === YES && (sure || (id === 'laundry' && a0 === YES && w)) ? hs.map(function (h, i) { return { t: t0 + i * H, v: h[0] }; }) : [] };
  }
  /** how long the windows stay wide open: by the temperature outside (Germany's environment ministry: 5-10 min in winter, 20-30 in summer); in poor air at most 10 */
  function mins(a, v) { var t = a.wx && a.wx.t; if (t == null || t > 22) return null; var m = t <= 5 ? 5 : t <= 14 ? 10 : 15; return v === SHORT ? Math.min(m, 10) : m; }
  /** clearly drier outside than a room at 21 °C and 50 %: airing takes damp out */
  function drier(a) { var t = a.wx && a.wx.t, h = a.wx && a.wx.hum; return t != null && h != null && t <= 18 && 216.7 * (h / 100 * 6.112 * Math.exp(17.62 * t / (243.12 + t))) / (273.15 + t) <= 7; }
  /** What is allowed for a short while now is told as that; a better hour takes its place only when it is within six hours, or [all]. */
  function phrase(s, a, now, all) {
    var today = wall(now, a.tz).d, near = function (t) { return t != null && (all || s.v !== SHORT || t - now <= 6 * H); };
    function hr(t) { var q = wall(t, a.tz); return S.hour(q.h, q.m); }
    function tom(t) { var q = wall(t, a.tz); return q.d > today && q.h >= 5; }
    if (s.v === YES) return s.turn && !tom(s.turn) ? f(S.until, hr(s.turn)) : S.yes;
    if (near(s.turn)) return f(tom(s.turn) ? S.fromT : S.from, hr(s.turn));
    if (near(s.least)) return s.least <= now ? S.leastN : f(tom(s.least) ? S.leastT : S.least, hr(s.least));
    var m = s.v === SHORT && s.id === 'window' ? mins(a, SHORT) : null;
    return m ? f(S.min, m) : s.v === SHORT ? S.short : s.all ? S.noDay : S.no;
  }
  window.NFrules = { read: read, say: say, phrase: phrase, C: C, S: S, find: function (t) { return find(t); }, full: function (f) { return full(f); } };

  // ---- the page
  var DEEP = ['#6FBDF0', '#FFC63D', '#FF8E7E'], TINT = ['#D6EEFF', '#FFEDB8', '#FFDAD4'];
  var SKY = ['#0D47A1', '#1777CA', '#008476', '#4F812C', '#F9A825', '#CC4800', '#B71C1C', '#4A148C'];
  var ICON = {"window":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.2,4.4H16.8V17.4H7.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.2,4.4L2.4,2.6V19.2L7.2,17.4M16.8,4.4L21.6,2.6V19.2L16.8,17.4\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M9.7,10.9a2.3,2.3 0 1,0 4.6,0a2.3,2.3 0 1,0 -4.6,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.6,21.6H19.4\"/></svg>","run":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M2.4,15.6C2.2,12.6 2.7,9.6 3.7,7.6C4.8,9 7.1,9 8.6,6.6L11.2,5.5L14.3,9.7C15.5,11.2 17.2,12.1 19,12.4C20.9,12.7 21.9,13.8 21.8,15.6Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M2.4,17H21.8C21.7,18.6 20.8,19.6 19.2,19.6H5C3.3,19.6 2.4,18.6 2.4,17Z\"/></svg>","kids":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M5.5,4.9a2.5,2.5 0 1,0 5.0,0a2.5,2.5 0 1,0 -5.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M8,8.2C5.4,8.2 4,9.9 4,12.2V15.4H5.7V21.4H10.3V15.4L10.6,12.6L13.2,14.6L14.2,13.2L11.4,9.6C10.7,8.7 9.6,8.2 8,8.2Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M14.9,10.9a2.1,2.1 0 1,0 4.2,0a2.1,2.1 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M17,13.8C15.2,13.8 14.2,14.9 14.2,16.5V18.4H15.3V21.4H18.7V18.4H19.8V16.5C19.8,14.9 18.8,13.8 17,13.8Z\"/></svg>","laundry":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.6,4.4C8,6.6 16,6.6 22.4,4.4\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M8.6,7.2L4.4,9.4L5.8,12.7L7.6,11.9V20.6H16.4V11.9L18.2,12.7L19.6,9.4L15.4,7.2C14.8,8.4 13.6,9 12,9C10.4,9 9.2,8.4 8.6,7.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8.8,4.2V7.6M15.2,4.2V7.6\"/></svg>","walk":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12,2.2C8.4,2.2 6.2,4.6 6.4,7.4C4.4,8 3.4,9.6 3.6,11.4C3.8,13.9 5.8,15.4 8.4,15.4H15.6C18.2,15.4 20.2,13.9 20.4,11.4C20.6,9.6 19.6,8 17.6,7.4C17.8,4.6 15.6,2.2 12,2.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12,10.4V20.6M12,14.2L15,11.6\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.6,21H18.4\"/></svg>","dog":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M3.2,11a2.0,2.6 0 1,0 4.0,0a2.0,2.6 0 1,0 -4.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M7.200000000000001,6.2a2.1,2.8 0 1,0 4.2,0a2.1,2.8 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12.6,6.2a2.1,2.8 0 1,0 4.2,0a2.1,2.8 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M16.8,11a2.0,2.6 0 1,0 4.0,0a2.0,2.6 0 1,0 -4.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12,11.4C9.4,11.4 6,14.8 6,17.8C6,19.8 7.4,20.9 9.1,20.9C10.3,20.9 11,20.4 12,20.4C13,20.4 13.7,20.9 14.9,20.9C16.6,20.9 18,19.8 18,17.8C18,14.8 14.6,11.4 12,11.4Z\"/></svg>","bike":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.8999999999999995,16a3.7,3.7 0 1,0 7.4,0a3.7,3.7 0 1,0 -7.4,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14.7,16a3.7,3.7 0 1,0 7.4,0a3.7,3.7 0 1,0 -7.4,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.6,16L9.4,9.2H15.6L18.4,16M9.4,9.2L12,16H5.6M12,16L15.6,9.2L14.8,6.2H17.4M7.6,6.8H10.8M9.4,9.2L8.7,6.8\"/></svg>","car":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M5.7,11.4L7.2,7.9C7.5,7.2 8.1,6.8 8.9,6.8H15.1C15.9,6.8 16.5,7.2 16.8,7.9L18.3,11.4C19.6,11.7 20.4,12.6 20.4,14V18.2H18.9V19.6C18.9,20.4 18.4,20.9 17.6,20.9C16.8,20.9 16.3,20.4 16.3,19.6V18.2H7.7V19.6C7.7,20.4 7.2,20.9 6.4,20.9C5.6,20.9 5.1,20.4 5.1,19.6V18.2H3.6V14C3.6,12.6 4.4,11.7 5.7,11.4ZM7.7,11.2H16.3L15.2,8.6H8.8ZM6.9,13.6a1.2,1.2 0 1,0 0,2.4a1.2,1.2 0 1,0 0,-2.4ZM17.1,13.6a1.2,1.2 0 1,0 0,2.4a1.2,1.2 0 1,0 0,-2.4Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7,2.2V4.2M12,1.8V3.8M17,2.2V4.2\"/></svg>"};
  var css = document.createElement('style');
  css.textContent = '#ow{margin:18px 0 26px}#owsel{font:inherit;font-weight:700;box-sizing:border-box;width:100%;padding:10px 14px 10px 40px;border-radius:14px;border:1px solid var(--line);background:var(--card) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2718%27 height=%2718%27 fill=%27none%27 stroke=%27%237a8594%27 stroke-width=%272.4%27 stroke-linecap=%27round%27%3E%3Ccircle cx=%277.5%27 cy=%277.5%27 r=%275.5%27/%3E%3Cpath d=%27M12 12l4.5 4.5%27/%3E%3C/svg%3E") no-repeat 14px 50%;color:var(--fg);text-overflow:ellipsis}#owsel:focus{outline:3px solid var(--acc);outline-offset:1px}' +
    '.owc{border-radius:26px;overflow:hidden;background:var(--card);margin-top:12px}.owh{padding:18px 22px 20px;color:#fff}.owh b{display:block;font-size:3rem;line-height:1.1;letter-spacing:-1px}.owh strong{font-size:1.25rem}.owh span{display:inline-block;margin:8px 6px 0 0;padding:2px 10px;border-radius:10px;background:rgba(0,0,0,.18);font-size:.88rem;font-weight:700}.owh p{margin:8px 0 0;font-size:.86rem;opacity:.95}' +
    '.owb{padding:16px}.owb h2{margin:0 4px 10px!important;font-size:1.15rem}.owg{display:grid;grid-template-columns:1fr 1fr;gap:9px}@media(min-width:680px){.owg{grid-template-columns:repeat(4,1fr)}}' +
    '.owg button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:9px;border-radius:20px;padding:10px;min-height:70px;color:#1B2430}.owg button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.owg button[aria-expanded=true]{box-shadow:inset 0 0 0 2px #1B2430}' +
    '.owg i{flex:none;width:40px;height:40px;border-radius:20px;display:flex;align-items:center;justify-content:center}.owg small{display:block;font-size:.8rem;color:#3A4654;line-height:1.3}.owg em{display:block;font-style:normal;font-weight:800;font-size:.96rem;line-height:1.3}' +
    '.owd{margin-top:10px;padding:14px;border-radius:18px;background:var(--bg)}.owd b{display:block;margin-bottom:8px}.ows{display:flex;gap:2px}.ows u{flex:1;text-decoration:none;font-size:.68rem;color:var(--mut);text-align:center;white-space:nowrap}.ows u:before{content:"";display:block;height:24px;border-radius:4px;background:var(--k);margin-bottom:4px;opacity:var(--o,1);box-shadow:var(--r,none)}' +
    '.owd p,.own{font-size:.84rem;color:var(--mut);margin:8px 0 0}.own{padding:0 6px}';
  css.textContent += '.owt{display:flex;gap:8px;align-items:center}.owq{position:relative;flex:1 1 auto;min-width:0;max-width:380px}#owl{position:absolute;z-index:9;left:0;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;border-radius:16px;border:1px solid var(--line);background:var(--bg);box-shadow:0 12px 34px rgba(0,0,0,.18);max-height:min(60vh,430px);overflow:auto}#owl[hidden]{display:none}#owl li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:6px 12px;margin:0;border-radius:11px;cursor:pointer;line-height:1.3}#owl li[aria-selected=true],#owl li[id]:hover{background:var(--card)}#owl b{font-weight:700;overflow-wrap:anywhere}#owl small{color:var(--mut);font-size:.82rem;text-align:end}#owl .nil{cursor:default;color:var(--mut);font-size:.9rem}#owshare{flex:none}#owshare{font:inherit;font-weight:700;padding:10px 16px;border-radius:14px;border:1px solid var(--line);background:transparent;color:var(--fg);cursor:pointer}';
  document.head.appendChild(css);
  // a link shared from the app: its store button is counted as a share
  if (/[?&]s=app\b/.test(location.search)) document.querySelectorAll('a.cta[href*="com.ditail.honestair"]').forEach(function (a) { a.href = a.href.replace(/utm_content%3D[a-z-]+/, 'utm_content%3Dshare'); });
  var byId = {}; C.forEach(function (c) { byId[c[0]] = c; });
  // the other places and, in Korean, which district a town belongs to
  var all = null, towns = {}, asked = null, off = false, first = {}, rank = {}; // rank = the order of the list, big places first
  C.forEach(function (c, i) { first[c[0]] = rank[c[0]] = i + 1; });
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); }
  function full(cb) {
    if (all) return cb();
    if (!asked) asked = Promise.all([get('/assets/nf-places.json?v=1'), ko ? get('/assets/nf-towns-kr.json?v=1') : {}]).then(function (r) { r[0].p.forEach(function (c, i) { byId[c[0]] = c; rank[c[0]] = rank[c[0]] || i + (!ko && c[2] === 'KR' ? 3000 : 1); }); all = r[0].p; towns = r[1]; });
    asked.then(cb, function () { asked = null; off = true; cb(); });
  }
  function store(v) { try { if (v == null) return localStorage.getItem('nf_city'); localStorage.setItem('nf_city', v); } catch (e) { } return null; }
  var asks = (location.search.match(/[?&]city=([a-z0-9-]+)/) || [])[1], saved = store();
  function pick() {
    if (byId[asks]) return asks;
    if (byId[saved]) return saved;
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { }
    if (tz === 'Asia/Calcutta') tz = 'Asia/Kolkata';
    for (var i = 0; i < C.length; i++) if (C[i][3] === tz) return C[i][0];
    return ko ? 'seoul' : 'london';
  }
  function name(c) { return ko ? c[4] || c[1] : c[1]; }
  var land = {}, lands = null; try { lands = new Intl.DisplayNames([ko ? 'ko' : 'en'], { type: 'region' }); } catch (e) { }
  function country(cc) { if (!land[cc]) { try { land[cc] = lands ? lands.of(cc) : cc; } catch (e) { land[cc] = cc; } } return land[cc]; }
  function norm(x) { return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[\s'’.·-]+/g, ''); }
  /** 0 the name itself, 1 begins with it, 2 a word of it does, 3 has it somewhere */
  function fits(c, q) {
    if (!c.s) c.s = [c[4], c[1]].concat(c[6] ? c[6].split('|') : []).filter(Boolean).map(function (x) { return [norm(x), x.split(/[\s-]+/).map(norm)]; });
    var b = 9; c.s.forEach(function (t) { var p = t[0].indexOf(q); if (p >= 0) b = Math.min(b, p === 0 ? (t[0].length === q.length ? 0 : 1) : t[1].some(function (w) { return w.indexOf(q) === 0; }) ? 2 : 3); });
    return b;
  }
  var BIG = ['london', 'new-york', 'los-angeles', 'toronto', 'sydney', 'delhi', 'singapore', 'tokyo'];
  function where(c) { return ko && c[2] === 'KR' && typeof c[3] === 'string' && c[3].indexOf('/') < 0 ? (name(c).indexOf(c[3]) === 0 ? '' : c[3]) : country(c[2]); }
  function find(text) { // at most eight lines: [id, name, where]
    var q = norm(text), here = (byId[city] || [])[2];
    if (!q) return C.slice().sort(function (a, b) { function v(c) { return c[2] === here ? first[c[0]] : BIG.indexOf(c[0]) >= 0 ? 500 + BIG.indexOf(c[0]) : 1000 + first[c[0]]; } return v(a) - v(b); }).slice(0, 8).map(function (c) { return [c[0], name(c), where(byId[c[0]])]; });
    var hit = []; (all || C).forEach(function (c) { var b = fits(c, q); if (b < 9) hit.push([b, c[2] === (ko ? 'KR' : here) ? 0 : 1, rank[c[0]], c]); });
    hit.sort(function (a, b) { for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
    var out = hit.map(function (h) { return [h[3][0], name(h[3]), where(h[3]), h[0]]; }), t = [];
    if (/[가-힣]/.test(q)) for (var id in towns) { var w = towns[id].split(' ').filter(function (x) { return x.indexOf(q) === 0; })[0]; if (w && byId[id]) t.push([id, w, name(byId[id]), w.length]); }
    t.sort(function (a, b) { return a[3] - b[3]; });
    var strong = out.filter(function (o) { return o[3] < 3; }), weak = out.filter(function (o) { return o[3] === 3; });
    return strong.slice(0, t.length ? 5 : 8).concat(t).concat(weak).slice(0, 8);
  }
  var city = pick(), open = 'window', last = null;
  box.innerHTML = '<div class="owt"><div class="owq"><input id="owsel" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="owl" aria-label="' + S.city + '" placeholder="' + S.hint + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><ul id="owl" role="listbox" aria-label="' + S.city + '" hidden></ul></div><button id="owshare" type="button">' + S.share + '</button></div><div class="owc" id="owout"><div class="owb"><p class="own">' + S.load + '</p></div></div>';
  var out = document.getElementById('owout'), sel = document.getElementById('owsel'), list = document.getElementById('owl'), rows = [], at = -1;
  function shown() { sel.value = name(byId[city]); }
  function shut() { list.hidden = true; sel.setAttribute('aria-expanded', 'false'); sel.removeAttribute('aria-activedescendant'); at = -1; }
  function mark(i) { at = i; [].forEach.call(list.children, function (li, k) { li.setAttribute('aria-selected', String(k === i)); if (k === i) li.scrollIntoView({ block: 'nearest' }); }); if (i >= 0) sel.setAttribute('aria-activedescendant', 'owo' + i); else sel.removeAttribute('aria-activedescendant'); }
  function offer(text) {
    rows = find(text);
    list.innerHTML = rows.length ? rows.map(function (r, i) { return '<li role="option" id="owo' + i + '" aria-selected="false"><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></li>'; }).join('') : '<li class="nil">' + (all || off ? S.nil : S.load) + '</li>';
    list.hidden = false; sel.setAttribute('aria-expanded', 'true'); at = -1; sel.removeAttribute('aria-activedescendant');
    if (text && rows.length) mark(0);
  }
  function go(id) { city = id; open = 'window'; store(id); shown(); shut(); try { history.replaceState(null, '', location.pathname + '?city=' + id); } catch (e) { } load(); }
  sel.addEventListener('focus', function () { sel.select(); offer(''); full(function () { if (!list.hidden && sel.value !== name(byId[city])) offer(sel.value); }); });
  sel.addEventListener('click', function () { if (list.hidden) offer(''); });
  sel.addEventListener('input', function () { offer(sel.value); full(function () { if (!list.hidden) offer(sel.value); }); });
  sel.addEventListener('keydown', function (e) {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.hidden) offer(''); else if (rows.length) mark((at + (e.key === 'ArrowDown' ? 1 : rows.length - (at < 0 ? 0 : 1))) % rows.length); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!list.hidden && rows.length) { go(rows[Math.max(0, at)][0]); sel.blur(); } }
    else if (e.key === 'Escape') { shown(); shut(); }
  });
  sel.addEventListener('blur', function () { shown(); shut(); });
  list.addEventListener('pointerdown', function (e) { e.preventDefault(); }); // the field keeps the focus until the tap is over
  list.addEventListener('click', function (e) { var li = e.target.closest('li[id]'); if (li) { go(rows[[].indexOf.call(list.children, li)][0]); sel.blur(); } });
  out.addEventListener('click', function (e) { var b = e.target.closest('button[data-id]'); if (!b) return; open = open === b.dataset.id ? null : b.dataset.id; draw(); var n = out.querySelector('button[data-id="' + b.dataset.id + '"]'); if (n) n.focus({ preventScroll: true }); });
  document.getElementById('owshare').addEventListener('click', function (e) {
    var b = e.currentTarget, url = location.origin + location.pathname + '?city=' + city, a = last && last.rec ? read(last.rec, Date.now()) : null;
    var line = name(byId[city]) + (a && !(a.age >= 6) ? ' · ' + ['window', 'run'].map(function (i) { return S.act[i] + ': ' + phrase(say(i, a, Date.now()), a, Date.now()); }).join(' · ') : '');
    if (navigator.share) navigator.share({ title: document.title, text: line, url: url }).catch(function () { });
    else if (navigator.clipboard) navigator.clipboard.writeText(line + '\n' + url).then(function () { b.textContent = S.copied; setTimeout(function () { b.textContent = S.share; }, 2000); });
  });
  function msg(t) { out.innerHTML = '<div class="owb"><p class="own">' + esc(t) + '</p></div>'; }
  function load() {
    if (!last || last.id !== city) msg(S.load);
    var want = city, c = byId[city], old = FEED + 'v1/c/' + c[2] + '.json';
    // a file of about twenty places around this one; the country file stands in while that one is not there
    (c[5] == null ? get(old) : get(FEED + 'v2/c/' + c[2] + '/' + c[5] + '.json').catch(function (e) { if (first[want]) return get(old); throw e; })).then(function (j) {
      if (want !== city) return;
      var rec = j.cities.filter(function (c) { return c.id === city; })[0]; last = { id: city, rec: rec, attr: j.attr || [] }; draw();
    }).catch(function () { if (want === city && !(last && last.id === city)) msg(S.err); });
  }
  function one(v) { return v < 0.05 ? '<0.1' : v.toFixed(1); }
  function draw() {
    var now = Date.now(), a = last && last.rec ? read(last.rec, now) : null;
    if (!a) return msg(S.none);
    var ids = Object.keys(S.act).filter(function (i) { return a.wx || (i !== 'laundry' && i !== 'car'); }), q = wall(a.at, a.tz), n = usAqi(a.pm25, a.pm10);
    var krN = a.kr ? Math.max(a.kr.pm25 || 0, a.kr.pm10 || 0) : 0, dark = a.g === 4;
    var from = a.src === 'station' ? esc(a.station || '') + ' ' + S.station + (a.km != null ? ' (' + a.km.toFixed(1) + S.km + ')' : '') : a.src === 'fit' ? S.near : S.mod;
    var h = '<div class="owh" style="background:' + SKY[a.g] + (dark ? ';color:#212121' : '') + '"><b>' + esc(S.x(one(a.ratio))) + '</b><strong>' + S.grades[a.g] + '</strong><br>' + (n != null ? '<span>' + S.aqi + (n > 500 ? '500+' : n) + '</span>' : '') + (krN ? '<span>' + S.kr + S.krg[krN - 1] + '</span>' : '') +
      '<p>PM2.5 ' + (a.pm25 != null ? Math.round(a.pm25 * 10) / 10 : '–') + (a.pm10 != null ? ' · PM10 ' + Math.round(a.pm10) : '') + ' µg/m³ · ' + from + ' · ' + f(S.reading, S.hour(q.h, q.m)) + '</p></div><div class="owb"><h2>' + S.title + '</h2><div class="owg">';
    var says = ids.map(function (i) { return say(i, a, now); });
    if (a.age != null && a.age >= 6) says = [];
    says.forEach(function (s) { h += '<button data-id="' + s.id + '" aria-expanded="' + (open === s.id) + '" style="background:' + TINT[s.v] + '"><i style="background:' + DEEP[s.v] + '">' + (ICON[s.id] || '') + '</i><span><small>' + S.act[s.id] + '</small><em>' + esc(phrase(s, a, now)) + '</em></span></button>'; });
    h += '</div>';
    var o = says.filter(function (s) { return s.id === open; })[0];
    if (o) {
      h += '<div class="owd"><b>' + S.act[o.id] + ' · ' + esc(phrase(o, a, now)) + '</b>';
      if (o.slots.length > 1) h += '<div class="ows">' + o.slots.map(function (s, i) { return '<u style="--k:' + DEEP[s.v] + (o.least != null && s.t !== o.least ? ';--o:.45' : '') + (s.t === o.least ? ';--r:inset 0 0 0 2px var(--fg)' : '') + '">' + (i % 3 === 0 ? pad(wall(s.t, a.tz).h) : '&nbsp;') + '</u>'; }).join('') + '</div>';
      var mm = o.id === 'window' && o.v !== NO ? mins(a, o.v) : null; if (mm) h += '<p style="color:var(--fg);font-weight:800;font-size:1rem;margin:12px 0 0">' + esc(f(S.open, mm)) + '</p>' + (drier(a) ? '<p style="margin:2px 0 0;font-size:.92rem">' + esc(S.dry) + '</p>' : '');
      var why = [], src = a.wx ? { KMA: ko ? '기상청' : 'KMA', JMA: ko ? '일본 기상청' : 'JMA' }[a.wx.src] || a.wx.src : '';
      var later = phrase(o, a, now, true); if (later !== phrase(o, a, now)) why.push(later);
      if (o.id !== 'car') why.push(S.of(one(a.ratio)) + ' (' + S.grades[a.g] + ')');
      if (a.wx) {
        if (o.by === 'temp') { var cold = o.id === 'laundry' || o.id === 'car'; why.push(f(cold ? S.temp : S.feels, Math.round(cold ? a.wx.t : a.wx.f) + '°C')); }
        var nx = a.wx.hours.filter(function (t) { return t.t > now && t.t < now + 24 * H && t.p > 0; })[0];
        if (wetCode(a.wx.code)) why.push(f(S.now, S.wx[wxIndex(a.wx.code)]) + ' (' + src + ')'); else if (nx) { var w = wall(nx.t, a.tz); why.push(S.wx[nx.p === 2 ? 5 : 4] + ' ' + f(S.at, S.hour(w.h, w.m)) + ' (' + src + ')'); }
      }
      if (o.turnBy === 'air' || o.least != null || (o.slots.length > 1 && o.id !== 'laundry')) why.push(S.model);
      h += '<p>' + esc(why.join(' · ')) + '</p></div>';
    } else if (says.length) h += '<p class="own">' + S.more + '</p>';
    if (a.lim.indexOf('forecast') >= 0) h += '<p class="own">' + S.limited + '</p>';
    var at = last.attr.map(function (t) { return t.replace(/^(자료|Data): /, ''); });
    h += '<details class="own"><summary>' + S.src + '</summary>' + at.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</details></div>';
    out.innerHTML = h;
  }
  shown();
  // a link or an earlier choice outside the 108 cities: the list first, then that place
  var other = asks && !byId[asks] ? asks : !asks && saved && !byId[saved] ? saved : null;
  if (other) full(function () { if (byId[other]) city = other; shown(); load(); }); else load();
  setInterval(function () { if (!document.hidden) load(); }, 20 * 60000);
})();
