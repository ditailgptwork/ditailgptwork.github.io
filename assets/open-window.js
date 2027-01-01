/* Not Fine on the web: "is now a good time?" The same rules as the app (Can.kt, MyPollen.kt 0.9.4), over our public hourly feed.
   No tracking, no location: the city comes from ?city=, the last choice on this device, or the time zone.
   v4j: about 4,300 places instead of 108. The first screen needs none of that: the list is a file of ours that is fetched when someone
   searches or opens a link to one of the others (the app shares such links).
   v4k: Japanese; in Japan the forecast as the JMA prints it (three hours, six hours) and the cedar and cypress pollen counts.
   v4r: "keep it short" says how many minutes, with the public guide behind it (the app's HowLong.kt), or what helps in rain, snow and pollen. */
(function () {
  var box = document.getElementById('ow');
  if (!box) return;
  var C = [["seoul","Seoul","KR","Asia/Seoul","서울",3],["busan","Busan","KR","Asia/Seoul","부산",8],["incheon","Incheon","KR","Asia/Seoul","인천",2],["daegu","Daegu","KR","Asia/Seoul","대구",10],["daejeon","Daejeon","KR","Asia/Seoul","대전",5],["gwangju","Gwangju","KR","Asia/Seoul","광주",0],["ulsan","Ulsan","KR","Asia/Seoul","울산",9],["sejong","Sejong","KR","Asia/Seoul","세종",5],["suwon","Suwon","KR","Asia/Seoul","수원",6],["seongnam","Seongnam","KR","Asia/Seoul","성남",6],["goyang","Goyang","KR","Asia/Seoul","고양",3],["uijeongbu","Uijeongbu","KR","Asia/Seoul","의정부",7],["pyeongtaek","Pyeongtaek","KR","Asia/Seoul","평택",6],["cheongju","Cheongju","KR","Asia/Seoul","청주",5],["chungju","Chungju","KR","Asia/Seoul","충주",11],["cheonan","Cheonan","KR","Asia/Seoul","천안",5],["jeonju","Jeonju","KR","Asia/Seoul","전주",4],["gunsan","Gunsan","KR","Asia/Seoul","군산",1],["changwon","Changwon","KR","Asia/Seoul","창원",9],["jinju","Jinju","KR","Asia/Seoul","진주",8],["pohang","Pohang","KR","Asia/Seoul","포항",10],["andong","Andong","KR","Asia/Seoul","안동",10],["chuncheon","Chuncheon","KR","Asia/Seoul","춘천",7],["wonju","Wonju","KR","Asia/Seoul","원주",6],["gangneung","Gangneung","KR","Asia/Seoul","강릉",11],["mokpo","Mokpo","KR","Asia/Seoul","목포",0],["yeosu","Yeosu","KR","Asia/Seoul","여수",4],["jeju","Jeju","KR","Asia/Seoul","제주",0],["tokyo","Tokyo","JP","Asia/Tokyo","도쿄",6],["osaka","Osaka","JP","Asia/Tokyo","오사카",3],["beijing","Beijing","CN","Asia/Shanghai","베이징",3],["shanghai","Shanghai","CN","Asia/Shanghai","상하이",4],["hong-kong","Hong Kong","HK","Asia/Hong_Kong","홍콩",0],["taipei","Taipei","TW","Asia/Taipei","타이베이",0],["bangkok","Bangkok","TH","Asia/Bangkok","방콕",0],["chiang-mai","Chiang Mai","TH","Asia/Bangkok","치앙마이",0],["hanoi","Hanoi","VN","Asia/Ho_Chi_Minh","하노이",0],["ho-chi-minh-city","Ho Chi Minh City","VN","Asia/Ho_Chi_Minh","호찌민",0],["jakarta","Jakarta","ID","Asia/Jakarta","자카르타",0],["surabaya","Surabaya","ID","Asia/Jakarta","수라바야",0],["manila","Manila","PH","Asia/Manila","마닐라",0],["kuala-lumpur","Kuala Lumpur","MY","Asia/Kuala_Lumpur","쿠알라룸푸르",0],["singapore","Singapore","SG","Asia/Singapore","싱가포르",0],["delhi","Delhi","IN","Asia/Kolkata","델리",7],["mumbai","Mumbai","IN","Asia/Kolkata","뭄바이",0],["kolkata","Kolkata","IN","Asia/Kolkata","콜카타",12],["bengaluru","Bengaluru","IN","Asia/Kolkata","벵갈루루",4],["lahore","Lahore","PK","Asia/Karachi","라호르",1],["karachi","Karachi","PK","Asia/Karachi","카라치",0],["dhaka","Dhaka","BD","Asia/Dhaka","다카",0],["kathmandu","Kathmandu","NP","Asia/Kathmandu","카트만두",0],["dubai","Dubai","AE","Asia/Dubai","두바이",0],["cairo","Cairo","EG","Africa/Cairo","카이로",0],["lagos","Lagos","NG","Africa/Lagos","라고스",0],["nairobi","Nairobi","KE","Africa/Nairobi","나이로비",0],["johannesburg","Johannesburg","ZA","Africa/Johannesburg","요하네스버그",1],["istanbul","Istanbul","TR","Europe/Istanbul","이스탄불",0],["tehran","Tehran","IR","Asia/Tehran","테헤란",0],["moscow","Moscow","RU","Europe/Moscow","모스크바",1],["warsaw","Warsaw","PL","Europe/Warsaw","바르샤바",1],["paris","Paris","FR","Europe/Paris","파리",1],["london","London","GB","Europe/London","런던",2],["berlin","Berlin","DE","Europe/Berlin","베를린",3],["madrid","Madrid","ES","Europe/Madrid","마드리드",3],["rome","Rome","IT","Europe/Rome","로마",3],["new-york","New York","US","America/New_York","뉴욕",14],["los-angeles","Los Angeles","US","America/Los_Angeles","로스앤젤레스",0],["chicago","Chicago","US","America/Chicago","시카고",11],["toronto","Toronto","CA","America/Toronto","토론토",1],["mexico-city","Mexico City","MX","America/Mexico_City","멕시코시티",1],["bogota","Bogotá","CO","America/Bogota","보고타",0],["lima","Lima","PE","America/Lima","리마",0],["santiago","Santiago","CL","America/Santiago","산티아고",0],["sao-paulo","São Paulo","BR","America/Sao_Paulo","상파울루",2],["rio-de-janeiro","Rio de Janeiro","BR","America/Sao_Paulo","리우데자네이루",2],["buenos-aires","Buenos Aires","AR","America/Argentina/Buenos_Aires","부에노스아이레스",0],["sydney","Sydney","AU","Australia/Sydney","시드니",0],["abuja","Abuja","NG","Africa/Lagos","아부자",1],["kano","Kano","NG","Africa/Lagos","카노",1],["cape-town","Cape Town","ZA","Africa/Johannesburg","케이프타운",0],["addis-ababa","Addis Ababa","ET","Africa/Addis_Ababa","아디스아바바",0],["kinshasa","Kinshasa","CD","Africa/Kinshasa","킨샤사",0],["dar-es-salaam","Dar es Salaam","TZ","Africa/Dar_es_Salaam","다르에스살람",0],["kampala","Kampala","UG","Africa/Kampala","캄팔라",0],["kigali","Kigali","RW","Africa/Kigali","키갈리",0],["accra","Accra","GH","Africa/Accra","아크라",0],["abidjan","Abidjan","CI","Africa/Abidjan","아비장",0],["dakar","Dakar","SN","Africa/Dakar","다카르",0],["bamako","Bamako","ML","Africa/Bamako","바마코",0],["ouagadougou","Ouagadougou","BF","Africa/Ouagadougou","와가두구",0],["niamey","Niamey","NE","Africa/Niamey","니아메",0],["ndjamena","N'Djamena","TD","Africa/Ndjamena","은자메나",0],["douala","Douala","CM","Africa/Douala","두알라",0],["luanda","Luanda","AO","Africa/Luanda","루안다",0],["lusaka","Lusaka","ZM","Africa/Lusaka","루사카",0],["harare","Harare","ZW","Africa/Harare","하라레",0],["maputo","Maputo","MZ","Africa/Maputo","마푸투",0],["antananarivo","Antananarivo","MG","Indian/Antananarivo","안타나나리보",0],["casablanca","Casablanca","MA","Africa/Casablanca","카사블랑카",0],["algiers","Algiers","DZ","Africa/Algiers","알제",0],["tunis","Tunis","TN","Africa/Tunis","튀니스",0],["lyon","Lyon","FR","Europe/Paris","리옹",2],["marseille","Marseille","FR","Europe/Paris","마르세유",2],["amman","Amman","JO","Asia/Amman","암만",0],["beirut","Beirut","LB","Asia/Beirut","베이루트",0],["baghdad","Baghdad","IQ","Asia/Baghdad","바그다드",0],["kabul","Kabul","AF","Asia/Kabul","카불",0],["kyiv","Kyiv","UA","Europe/Kyiv","키이우",1]];
  var J1 = {"seoul":"ソウル","busan":"釜山","incheon":"仁川","daegu":"大邱","daejeon":"大田","gwangju":"光州","ulsan":"蔚山","sejong":"世宗","suwon":"水原","seongnam":"城南","goyang":"高陽","uijeongbu":"議政府","pyeongtaek":"平沢","cheongju":"清州","chungju":"忠州","cheonan":"天安","jeonju":"全州","gunsan":"群山","changwon":"昌原","jinju":"晋州","pohang":"浦項","andong":"安東","chuncheon":"春川","wonju":"原州","gangneung":"江陵","mokpo":"木浦","yeosu":"麗水","jeju":"済州","tokyo":"東京","osaka":"大阪","beijing":"北京","shanghai":"上海","hong-kong":"香港","taipei":"台北","bangkok":"バンコク","chiang-mai":"チェンマイ","hanoi":"ハノイ","ho-chi-minh-city":"ホーチミン","jakarta":"ジャカルタ","surabaya":"スラバヤ","manila":"マニラ","kuala-lumpur":"クアラルンプール","singapore":"シンガポール","delhi":"デリー","mumbai":"ムンバイ","kolkata":"コルカタ","bengaluru":"ベンガルール","lahore":"ラホール","karachi":"カラチ","dhaka":"ダッカ","kathmandu":"カトマンズ","dubai":"ドバイ","cairo":"カイロ","lagos":"ラゴス","nairobi":"ナイロビ","johannesburg":"ヨハネスブルグ","istanbul":"イスタンブール","tehran":"テヘラン","moscow":"モスクワ","warsaw":"ワルシャワ","paris":"パリ","london":"ロンドン","berlin":"ベルリン","madrid":"マドリード","rome":"ローマ","new-york":"ニューヨーク","los-angeles":"ロサンゼルス","chicago":"シカゴ","toronto":"トロント","mexico-city":"メキシコシティ","bogota":"ボゴタ","lima":"リマ","santiago":"サンティアゴ","sao-paulo":"サンパウロ","rio-de-janeiro":"リオデジャネイロ","buenos-aires":"ブエノスアイレス","sydney":"シドニー","abuja":"アブジャ","kano":"カノ","cape-town":"ケープタウン","addis-ababa":"アディスアベバ","kinshasa":"キンシャサ","dar-es-salaam":"ダルエスサラーム","kampala":"カンパラ","kigali":"キガリ","accra":"アクラ","abidjan":"アビジャン","dakar":"ダカール","bamako":"バマコ","ouagadougou":"ワガドゥグ","niamey":"ニアメ","ndjamena":"ンジャメナ","douala":"ドゥアラ","luanda":"ルアンダ","lusaka":"ルサカ","harare":"ハラレ","maputo":"マプト","antananarivo":"アンタナナリボ","casablanca":"カサブランカ","algiers":"アルジェ","tunis":"チュニス","lyon":"リヨン","marseille":"マルセイユ","amman":"アンマン","beirut":"ベイルート","baghdad":"バグダッド","kabul":"カブール","kyiv":"キーウ"};
  var lang = (document.documentElement.lang || 'en').slice(0, 2), ko = lang === 'ko', ja = lang === 'ja';
  var FEED = '/honest-air-data/', H = 3600000, YES = 0, SHORT = 1, NO = 2;
  var S = ja ? {
    title: 'ほかのことは？', air: '空気 ', dark: '日が出ている時間が足りません', city: '市区町村を探す', hint: '市区町村の名前', nil: '見つかりません。近くの大きな市の名前を入れると出ます。', load: '読み込み中です', none: '今、この場所の測定値はありません。', err: 'データを読み込めませんでした。少したってから開き直してください。',
    x: function (v) { return v + '倍'; }, of: function (v) { return 'WHO 24時間指針値の' + v + '倍'; }, aqi: '米国AQI ', kr: 'エアコリア ',
    grades: ['最高', '良い', 'まずまず', 'ふつう', '悪い', 'かなり悪い', '非常に悪い', '最悪'], krg: ['良い', 'ふつう', '悪い', '非常に悪い'],
    yes: '大丈夫', until: '%sまで大丈夫', short: '短めに', min: '%s分だけ', rest: '%s分ごとに休む', umb: '傘があれば大丈夫', inn: '吹き込まなければ大丈夫', ice: '足元に注意', mask: 'マスクがあると楽', nar: '10cmだけ開ける', paw: '地面を%s秒さわって', coat: '小型犬や毛の薄い犬には服を着せて', tiny: '小型犬や毛の薄い犬は、もっと短く', unit: '%s分', by: '出典', open: '全開なら%s分で足ります', dry: '外はふつうの室内より乾いているので、湿気が抜けます', from: '%sから大丈夫', fromT: '明日%sから大丈夫', no: '今は控えて', noDay: '今日は控えて', least: 'ましなのは%s', leastT: 'ましなのは明日%s', leastN: '今ならまだまし',
    act: { laundry: '洗濯物の外干し', window: '窓を開ける', kids: '子どもと外出', walk: '散歩', run: '外で運動', bike: '自転車', dog: '犬の散歩', car: '洗車' },
    wx: ['晴れ', 'くもり', '霧', '霧雨', '雨', '雪', 'にわか雨', '雷雨'], now: '今%s', at: '%sから', atT: '明日%sから', feels: '体感%s', temp: '気温%s', model: 'モデル推定', limited: 'この国では、現地の規則により予報や天気を表示していません。', limJP: 'PM2.5の予測は表示していません。天気は気象庁の発表のままです。', polStart: function (m, d) { return 'スギ花粉の飛び始めは例年' + m + '月' + d + '日ごろ'; }, polPage: ['/ja/kafun/', '都市別の花粉カレンダー'],
    station: '測定局', near: '近くの測定局に合わせたモデル', mod: 'モデル値', km: ' km', reading: '%sの測定', src: 'データの出典', more: 'マスを押すと理由が出ます。', share: '共有', copied: 'アドレスをコピーしました', hour: function (h, m) { return m ? pad(h) + ':' + pad(m) : h + '時'; },
    three: '3時間ごとの天気と、6時間ごとの降水確率（気象庁の発表）', sky: ['晴れ', 'くもり', '雨', '雨か雪', '雪'], pop: '降水確率', hr: function (h) { return h + '時'; },
    pol: 'スギ・ヒノキ花粉：%s', polOf: function (d, at, n) { return '（' + d[1] + '月' + d[2] + '日に' + at + 'で' + n + '個）'; }, polUsual: '（例年のこの週の量）', ranks: ['少ない', 'やや多い', '多い', '非常に多い', '極めて多い'], lace: '花粉が多い時期は、窓を10cmほど開けてレースのカーテンを閉めると、入る量がおよそ4分の1になります（環境省の実験）。', inside: '花粉がつくので、部屋干しか乾燥機が向いています。'
  } : ko ? {
    title: '다른 것도 해도 될까?', air: '공기 ', dark: '해 떠 있는 시간이 모자라요', city: '동네나 도시 찾기', hint: '동네나 도시 이름', nil: '찾는 곳이 없어요. 가까운 시·군·구나 큰 도시 이름을 넣으면 나와요.', load: '불러오는 중이에요', none: '지금은 이곳의 측정값이 없어요.', err: '자료를 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.',
    x: function (v) { return v + '배'; }, of: function (v) { return 'WHO 하루 권고치의 ' + v + '배'; }, aqi: '미국 AQI ', kr: '에어코리아 ',
    grades: ['최고', '좋음', '양호', '보통', '나쁨', '상당히 나쁨', '매우 나쁨', '최악'], krg: ['좋음', '보통', '나쁨', '매우 나쁨'],
    yes: '좋아요', until: '%s까지 좋아요', short: '짧게만', min: '%s분만', rest: '%s분마다 쉬어요', umb: '우산 쓰면 돼요', inn: '안 들이치면 돼요', ice: '미끄럼만 조심해요', mask: '마스크 쓰면 나아요', nar: '10cm만 열어요', paw: '바닥 %s초 짚어 봐요', coat: '작거나 털이 얇은 강아지는 옷을 입혀요', tiny: '작거나 털이 얇으면 더 짧게 다녀와요', unit: '%s분', by: '출처', open: '활짝 열면 %s분이면 돼요', dry: '보통 집 안보다 밖이 건조해서 습기가 빠져요', from: '%s부터 좋아요', fromT: '내일 %s부터 좋아요', no: '지금은 안 돼요', noDay: '오늘은 안 돼요', least: '그나마 %s', leastT: '그나마 내일 %s', leastN: '지금이 그나마 나아요',
    act: { window: '창문 열기', run: '밖에서 운동', kids: '아이랑 외출', laundry: '빨래 널기', walk: '산책', dog: '강아지 산책', bike: '자전거', car: '세차' },
    wx: ['맑음', '흐림', '안개', '이슬비', '비', '눈', '소나기', '뇌우'], now: '지금 %s', at: '%s부터', atT: '내일 %s부터', feels: '체감 %s', temp: '기온 %s', model: '모델 추정', limited: '이 나라는 현지 규정에 따라 예보나 날씨를 보여 주지 않아요.', limJP: '공기 예측은 보여 주지 않아요. 날씨는 일본 기상청이 발표한 그대로예요.', polStart: function (m, d) { return '삼나무 꽃가루는 예년 ' + m + '월 ' + d + '일쯤 날리기 시작해요'; }, polPage: ['/ko/japan-pollen/', '일본 도시별 꽃가루 달력'],
    station: '측정소', near: '가까운 측정소로 보정한 모델', mod: '모델 값', km: ' km', reading: '%s 측정', src: '자료', more: '칸을 누르면 이유가 나와요.', share: '공유', copied: '주소를 복사했어요', hour: function (h, m) { return m ? pad(h) + ':' + pad(m) : h + '시'; },
    three: '세 시간마다의 날씨와 여섯 시간마다의 비 올 확률 (일본 기상청 발표)', sky: ['맑음', '흐림', '비', '비나 눈', '눈'], pop: '비 올 확률', hr: function (h) { return h + '시'; },
    pol: '삼나무·편백 꽃가루: %s', polOf: function (d, at, n) { return ' (' + d[1] + '월 ' + d[2] + '일 ' + at + '에서 ' + n + '개)'; }, polUsual: ' (예년 이 주의 양)', ranks: ['적음', '조금 많음', '많음', '매우 많음', '극히 많음'], lace: '꽃가루가 많은 때는 창을 10cm쯤만 열고 레이스 커튼을 치면 들어오는 양이 4분의 1쯤으로 줄어요 (일본 환경성 실험).', inside: '꽃가루가 붙으니 집 안에 널거나 건조기를 쓰는 편이 나아요.'
  } : {
    title: 'And everything else?', air: 'Air: ', dark: 'Not enough daylight ahead', city: 'Find a city or district', hint: 'City or district', nil: 'No match. A bigger city nearby should be on the list.', load: 'Loading', none: 'There is no reading for this place right now.', err: 'The data did not load. Please try again in a moment.',
    x: function (v) { return v + '×'; }, of: function (v) { return v + '× the WHO 24-hour guideline'; }, aqi: 'US AQI ', kr: 'AirKorea ',
    grades: ['Excellent', 'Good', 'Okay', 'Fair', 'Poor', 'Bad', 'Very bad', 'Worst'], krg: ['Good', 'Moderate', 'Unhealthy', 'Very unhealthy'],
    yes: 'Good now', until: 'Good until %s', short: 'Keep it short', min: 'Only %s min', rest: 'Rest every %s min', umb: 'OK with an umbrella', inn: 'OK if it doesn’t blow in', ice: 'Mind the ice', mask: 'Better with a mask', nar: 'Open it just 10 cm', paw: 'Touch the ground for %s sec', coat: 'A coat for small or thin-coated dogs', tiny: 'Shorter still for small or thin-coated dogs', unit: '%s min', by: 'Source', open: 'Wide open, %s minutes is enough', dry: 'Drier outside than in most homes, so damp goes out', from: 'Good from %s', fromT: 'Good from %s tomorrow', no: 'Not now', noDay: 'Not today', least: 'Least bad at %s', leastT: 'Least bad at %s tomorrow', leastN: 'Least bad right now',
    act: { window: 'Open windows', run: 'Outdoor workout', kids: 'Out with kids', laundry: 'Hang laundry', walk: 'Take a walk', dog: 'Walk the dog', bike: 'Bike ride', car: 'Wash the car' },
    wx: ['Clear', 'Cloudy', 'Fog', 'Drizzle', 'Rain', 'Snow', 'Showers', 'Thunderstorm'], now: '%s now', at: 'from %s', atT: 'from %s tomorrow', feels: 'feels %s', temp: 'Temperature %s', model: 'model estimate', limited: 'Local rules leave forecasts or weather off for this country.', limJP: 'No air forecast here. The weather is as the Japan Meteorological Agency issued it.', polStart: function (m, d) { return 'Cedar pollen usually starts around ' + ['January', 'February', 'March', 'April', 'May'][m - 1] + ' ' + d; }, polPage: ['/japan-pollen/', 'Pollen calendar by city'],
    station: 'station', near: 'model fitted to a nearby station', mod: 'model value', km: ' km', reading: 'read %s', src: 'Data', more: 'Tap a tile to see why.', share: 'Share', copied: 'Link copied', hour: function (h, m) { return pad(h) + ':' + pad(m); },
    three: 'Weather for every three hours and chance of rain for every six, as issued by the Japan Meteorological Agency', sky: ['Clear', 'Cloudy', 'Rain', 'Rain or snow', 'Snow'], pop: 'Chance of rain', hr: function (h) { return pad(h); },
    pol: 'Cedar and cypress pollen: %s', polOf: function (d, at, n) { return ' (' + n + ' grains on ' + +d[1] + '/' + +d[2] + ', ' + at + ')'; }, polUsual: ' (usual for this week)', ranks: ['low', 'fairly high', 'high', 'very high', 'extremely high'], lace: 'In heavy pollen, open the window about 10 cm behind a lace curtain: about a quarter as much gets in (test by Japan’s environment ministry).', inside: 'Pollen sticks to washing, so dry it indoors or in a dryer.'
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
    var r = { window: [-99, -5, 33, 99], kids: [-27, -10, 32, 38], run: [-27, -10, 31, 36], bike: [-27, -10, 31, 36], walk: [-27, -10, 33, 39], dog: [-20, 0, 29.4, 35] }[id];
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
  /** The chance of rain the source gives for the hour: in Japan that of the six hours it belongs to; null = none given. */
  function chanceOf(x, j) {
    var q = x.pop6, i = q && q.p ? Math.floor((Date.parse(x.hours.t0) + j * H - Date.parse(q.t0)) / (6 * H)) : -1, c = (x.hours.c || '')[j];
    return i >= 0 && q.p[i] != null ? q.p[i] : c === 'A' ? 100 : c >= '0' && c <= '9' ? +c * 10 : null;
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
    if (x) { var wh = []; if (x.hours && x.hours.p) for (var j = 0; j < x.hours.p.length; j++) wh.push({ t: Date.parse(x.hours.t0) + j * H, p: +x.hours.p[j], c: chanceOf(x, j) }); o.wx = { hum: x.hum, f: x.feels != null ? x.feels : x.temp, t: x.temp, max: x.tmax, code: x.wmo, src: x.src, hours: wh, days: x.days || [], h3: x.h3, pop6: x.pop6 }; }
    o.pol = r.polcal || null; o.cc = r.cc;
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
  /** Cedar and cypress in Japan, as in the app: the last count while it is two days old at most, else the usual amount of the week from the
      usual first day on. {rank: 0 low .. 4 extremely high, now: the count} or null. */
  function cedar(a, now) {
    var y = a.pol; if (!y || !y.wk || !y.st) return null;
    var d = wall(now, a.tz).d.split('-').map(Number), day = Date.UTC(d[0], d[1] - 1, d[2]);
    if (d[1] !== 12 && d[1] > 5) return null;
    function rank(n) { return y.lim.filter(function (v) { return n >= v; }).length; }
    if (y.now && y.now.d) { var q = y.now.d.split('-').map(Number), gone = (day - Date.UTC(q[0], q[1] - 1, q[2])) / 86400000; if (gone >= 0 && gone <= 2) return { rank: rank(y.now.n), now: y.now }; }
    var st = y.st.slice().sort()[y.st.length >> 1].split('-').map(Number);
    if (d[1] === 12 || day < Date.UTC(d[0], st[0] - 1, st[1])) return null;
    return { rank: rank(y.wk[Math.floor((day - Date.UTC(d[0], 0, 1)) / 86400000 / 7)] || 0), now: null };
  }
  function byPollen(id, p) { var l = p ? [0, 2, 3, 3, 4][p.rank] : 0; return l < 3 || id === 'car' ? YES : id === 'laundry' ? NO : l >= 4 && (id === 'run' || id === 'bike' || id === 'kids') ? NO : SHORT; }
  function say(id, a, now) {
    var pv = byPollen(id, cedar(a, now));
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
    // washing hangs for hours: an hour more likely wet than dry counts as wet
    function risky(t) { return wet(t) || (!!w && w.hours.some(function (h) { return h.t < t + H && h.t + H > t && h.c >= 50; })); }
    var ice = !!w && w.t != null && w.t <= 0;
    function hourOf(k) { return wall(t0 + k * H, a.tz).h; }
    if (id === 'car') { var soon = wet(t0) || w.hours.some(function (h) { return h.t + H > now && h.p > 0; }) || w.days.slice(0, 2).some(function (d) { return (d.rain_mm || 0) >= 1 || (d.pop || 0) >= 60; }); return { id: id, v: soon || ice ? NO : YES, by: ice && !soon ? 'temp' : 'wet', all: soon, slots: [] }; }
    function at(k) {
      var t = t0 + k * H, v = airAt(k), by = 'air';
      function worse(x, b) { if (x > v) { v = x; by = b; } }
      if (id === 'laundry') { if ([0, 1, 2, 3].some(function (i) { return risky(t + i * H); })) worse(NO, 'wet'); if (!light(Math.max(t, now), a.lat, a.lon) || !light(t + 2 * H, a.lat, a.lon)) worse(NO, 'dark'); if ((w && w.max != null && w.max <= 2) || (ice && (k === 0 || hourOf(k) < 11 || (hourOf(0) >= 11 && hourOf(k) > hourOf(0))))) worse(NO, 'temp'); }
      else if (wet(t)) worse({ window: SHORT, kids: SHORT, walk: SHORT, dog: SHORT }[id] || NO, 'wet');
      worse(pv, 'pollen');
      return [v, by];
    }
    var heat = byTemp(id, w ? w.f : null), n = 1, hs = [], k;
    if (sure) { n = 0; while (n < 24 && (n === 0 || out[t0 + n * H] != null)) n++; } else if (w) n = 24;
    for (k = 0; k < n; k++) hs.push(at(k));
    var v0 = hs[0][0], by = hs[0][1], turn = -1;
    if (heat > v0) { v0 = heat; by = 'temp'; }
    else if (heat === SHORT && v0 === SHORT && id !== 'window' && !(by === 'air' && id === 'dog' && a.g >= 6 && w.f > -6.7)) by = 'temp'; // two reasons at once: the shorter time speaks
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
  /** The minutes behind a "short": each from a public guide that names them for that kind of air, cold or heat (all read on 2027-01-01). */
  var ORG = {
    wa: ['Washington State Department of Health', '미국 워싱턴주 보건국', '米ワシントン州保健局', 'https://doh.wa.gov/sites/default/files/legacy/Documents/Pubs//334-332.pdf'],
    bay: ['Bay Area Air District, California', '미국 베이에어리어 대기질관리청', '米ベイエリア大気管理局', 'https://www.baaqmd.gov/~/media/files/communications-and-outreach/wildfire-materials/aq-levels-school-guidelines-pdf.pdf'],
    tor: ['City of Toronto', '캐나다 토론토시', 'カナダ・トロント市', 'https://www.toronto.ca/community-people/health-wellness-care/health-programs-advice/staying-healthy-in-cold-weather/cold-weather-plans-for-groups-organizations/'],
    fcps: ['Fairfax County Public Schools, Virginia', '미국 페어팩스 교육청', '米フェアファックス郡教育庁', 'https://content.govdelivery.com/attachments/VAEDUFCPS/2023/12/01/file_attachments/2702804/Cold%20Weather%20Safety%20seh-23%20(1).pdf'],
    jspo: ['Japan Sport Association', '일본스포츠협회', '日本スポーツ協会', 'https://www.wbgt.env.go.jp/pdf/manual/heatillness_manual_3-3.pdf'],
    vca: ['VCA Animal Hospitals', 'VCA 동물병원', 'VCA動物病院', 'https://vcahospitals.com/resources/lifestyle-dog/hazards-safety/winter-safety-tips'],
    bva: ['British Veterinary Association', '영국수의사협회', '英国獣医師会', 'https://bva.co.uk/news-and-blog/news-article/if-in-doubt-don-t-go-out-dog-owners-urged-to-rethink-walks-during-hot-weather/'],
    vet: ['GoodRx, checked by a vet', 'GoodRx(수의사 감수)', 'GoodRx（獣医師が確認）', 'https://www.goodrx.com/pet-health/dog/what-temperature-too-hot-for-dogs-to-walk'],
    kr: ['Korea’s climate council and disease agency', '국가기후환경회의·질병관리본부', '韓国の国家気候環境会議・疾病管理本部', 'https://www.newsis.com/view/NISX20191111_0000826006'],
    de: ['German environment ministry', '독일 환경부', 'ドイツ環境省', 'https://www.bundesumweltministerium.de/themen/gesundheit/innenraumluft/richtiges-lueften-und-heizen'],
    uba: ['German Environment Agency', '독일 환경청', 'ドイツ環境庁', 'https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur'],
    moe: ['Japan’s environment ministry, pollen manual 2022', '일본 환경성 꽃가루 안내서(2022)', '環境省 花粉症環境保健マニュアル2022', 'https://www.env.go.jp/content/900406385.pdf']
  };
  function span(x, y) { return x === y ? '' + x : x + (ko || ja ? '~' : '–') + y; }
  /** degrees as the place itself counts them */
  function deg(c, a) { return /^(US|PR|VI|GU|AS|MP|BS|BZ|KY|PW)$/.test(a.cc) ? Math.round(c * 9 / 5 + 32) + '°F' : Math.round(c) + '°C'; }
  /** a dog's heat has no minutes anywhere; it has a test: a hand on the ground for five seconds */
  function paw(o, a) { var w = a.wx, x = w ? w.f != null ? w.f : w.t : 0; return o.id === 'dog' && o.by === 'temp' && x > 15; }
  /** [minutes, whose, the range it is given for, from, to, a rest every so many minutes?] or null where no guide names minutes */
  function cap(o, a, v) {
    var id = o.id, by = o.by, t = a.wx && a.wx.t, x = a.wx ? a.wx.f != null ? a.wx.f : a.wx.t : null;
    if (id === 'window') {
      if (by === 'wet' || by === 'pollen' || v === NO) return null;
      var m = mins(a, v);
      if (v === SHORT && by === 'air' && (m == null || m > 5)) return [10, 'kr', 'PM2.5 ' + span(36, 75) + ' µg/m³', 10, 10];
      if (m == null) return v === SHORT ? [10, 'uba', '', 10, 20] : null;
      return m <= 10 ? [m, 'de', '', 5, 10] : [m, 'uba', '', 10, 20];
    }
    if (v !== SHORT || id === 'laundry' || id === 'car') return null;
    if (by === 'air') return id === 'dog' && a.g >= 6 ? [15, 'bay', 'US AQI ' + span(151, 200), 15, 15] : [60, 'wa', 'US AQI ' + span(101, 150), 60, 60];
    if (by !== 'temp' || x == null || paw(o, a)) return null;
    if (x > 15) return [20, 'jspo', span(deg(31, a), deg(35, a)), 10, 20, true];
    if (id === 'dog') return x <= -6.7 ? [10, 'vca', '≤ ' + deg(-6.7, a), 5, 10] : [15, 'vet', '≤ ' + deg(0, a), 10, 15];
    return id === 'kids' && x <= -20.5 ? [15, 'fcps', f(S.feels, '≤ ' + deg(-20.6, a)), 15, 15] : [30, 'tor', f(S.feels, '≤ ' + deg(-10, a)), 30, 30];
  }
  function brief(o, a) {
    var c = cap(o, a, SHORT); if (c) return f(c[5] ? S.rest : S.min, c[0]);
    if (paw(o, a)) return f(S.paw, 5);
    if (o.by === 'wet') return o.id === 'window' ? S.inn : a.wx && wxIndex(a.wx.code) === 5 ? S.ice : S.umb;
    return o.by === 'pollen' ? o.id === 'window' ? S.nar : S.mask : S.short;
  }
  /** "Source: City of Toronto · feels ≤ -10°C · 30 min", a link to the guide itself */
  function source(o, a) {
    var c = cap(o, a, o.v), g = c ? ORG[c[1]] : o.v !== SHORT ? null : o.by === 'pollen' ? ORG.moe : paw(o, a) ? ORG.bva : null; if (!g) return '';
    var l = [ko ? g[1] : ja ? g[2] : g[0]]; if (c && c[2]) l.push(c[2]); if (c) l.push(f(S.unit, span(c[3], c[4])));
    return '<p class="owf"><a href="' + esc(g[3]) + '" target="_blank" rel="noopener">' + S.by + ' · ' + esc(l.join(' · ')) + '</a></p>';
  }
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
    return s.v === SHORT ? brief(s, a) : s.all ? S.noDay : S.no;
  }
  window.NFrules = { read: read, say: say, phrase: phrase, cap: cap, brief: brief, source: source, C: C, S: S, find: function (t) { return find(t); }, full: function (f) { return full(f); }, cedar: cedar };

  // ---- the page
  var DEEP = ['#6FBDF0', '#FFC63D', '#FF8E7E'], TINT = ['#D6EEFF', '#FFEDB8', '#FFDAD4'];
  var SKY = ['#0D47A1', '#1777CA', '#008476', '#4F812C', '#F9A825', '#CC4800', '#B71C1C', '#4A148C'];
  var ICON = {"window":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.2,4.4H16.8V17.4H7.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7.2,4.4L2.4,2.6V19.2L7.2,17.4M16.8,4.4L21.6,2.6V19.2L16.8,17.4\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M9.7,10.9a2.3,2.3 0 1,0 4.6,0a2.3,2.3 0 1,0 -4.6,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4.6,21.6H19.4\"/></svg>","run":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M2.4,15.6C2.2,12.6 2.7,9.6 3.7,7.6C4.8,9 7.1,9 8.6,6.6L11.2,5.5L14.3,9.7C15.5,11.2 17.2,12.1 19,12.4C20.9,12.7 21.9,13.8 21.8,15.6Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M2.4,17H21.8C21.7,18.6 20.8,19.6 19.2,19.6H5C3.3,19.6 2.4,18.6 2.4,17Z\"/></svg>","kids":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M5.5,4.9a2.5,2.5 0 1,0 5.0,0a2.5,2.5 0 1,0 -5.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M8,8.2C5.4,8.2 4,9.9 4,12.2V15.4H5.7V21.4H10.3V15.4L10.6,12.6L13.2,14.6L14.2,13.2L11.4,9.6C10.7,8.7 9.6,8.2 8,8.2Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M14.9,10.9a2.1,2.1 0 1,0 4.2,0a2.1,2.1 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M17,13.8C15.2,13.8 14.2,14.9 14.2,16.5V18.4H15.3V21.4H18.7V18.4H19.8V16.5C19.8,14.9 18.8,13.8 17,13.8Z\"/></svg>","laundry":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.6,4.4C8,6.6 16,6.6 22.4,4.4\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M8.6,7.2L4.4,9.4L5.8,12.7L7.6,11.9V20.6H16.4V11.9L18.2,12.7L19.6,9.4L15.4,7.2C14.8,8.4 13.6,9 12,9C10.4,9 9.2,8.4 8.6,7.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8.8,4.2V7.6M15.2,4.2V7.6\"/></svg>","walk":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12,2.2C8.4,2.2 6.2,4.6 6.4,7.4C4.4,8 3.4,9.6 3.6,11.4C3.8,13.9 5.8,15.4 8.4,15.4H15.6C18.2,15.4 20.2,13.9 20.4,11.4C20.6,9.6 19.6,8 17.6,7.4C17.8,4.6 15.6,2.2 12,2.2Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12,10.4V20.6M12,14.2L15,11.6\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.6,21H18.4\"/></svg>","dog":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M3.2,11a2.0,2.6 0 1,0 4.0,0a2.0,2.6 0 1,0 -4.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M7.200000000000001,6.2a2.1,2.8 0 1,0 4.2,0a2.1,2.8 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12.6,6.2a2.1,2.8 0 1,0 4.2,0a2.1,2.8 0 1,0 -4.2,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M16.8,11a2.0,2.6 0 1,0 4.0,0a2.0,2.6 0 1,0 -4.0,0Z\"/><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M12,11.4C9.4,11.4 6,14.8 6,17.8C6,19.8 7.4,20.9 9.1,20.9C10.3,20.9 11,20.4 12,20.4C13,20.4 13.7,20.9 14.9,20.9C16.6,20.9 18,19.8 18,17.8C18,14.8 14.6,11.4 12,11.4Z\"/></svg>","bike":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M1.8999999999999995,16a3.7,3.7 0 1,0 7.4,0a3.7,3.7 0 1,0 -7.4,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14.7,16a3.7,3.7 0 1,0 7.4,0a3.7,3.7 0 1,0 -7.4,0Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M5.6,16L9.4,9.2H15.6L18.4,16M9.4,9.2L12,16H5.6M12,16L15.6,9.2L14.8,6.2H17.4M7.6,6.8H10.8M9.4,9.2L8.7,6.8\"/></svg>","car":"<svg width=\"24\" height=\"24\" aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path fill=\"#1B2430\" fill-rule=\"evenodd\" d=\"M5.7,11.4L7.2,7.9C7.5,7.2 8.1,6.8 8.9,6.8H15.1C15.9,6.8 16.5,7.2 16.8,7.9L18.3,11.4C19.6,11.7 20.4,12.6 20.4,14V18.2H18.9V19.6C18.9,20.4 18.4,20.9 17.6,20.9C16.8,20.9 16.3,20.4 16.3,19.6V18.2H7.7V19.6C7.7,20.4 7.2,20.9 6.4,20.9C5.6,20.9 5.1,20.4 5.1,19.6V18.2H3.6V14C3.6,12.6 4.4,11.7 5.7,11.4ZM7.7,11.2H16.3L15.2,8.6H8.8ZM6.9,13.6a1.2,1.2 0 1,0 0,2.4a1.2,1.2 0 1,0 0,-2.4ZM17.1,13.6a1.2,1.2 0 1,0 0,2.4a1.2,1.2 0 1,0 0,-2.4Z\"/><path fill=\"none\" stroke=\"#1B2430\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M7,2.2V4.2M12,1.8V3.8M17,2.2V4.2\"/></svg>"}, WHALE = {"happy":"<path d=\"M24,97a26,2.8 0 1,1 52,0a26,2.8 0 1,1 -52,0z\" fill=\"#000000\" fill-opacity=\"0.09\"/><path d=\"M72,80C86,79 94,68 93,52L85,51C85,61 80,66 70,66Z\" fill=\"#7FC6F1\"/><g transform=\"translate(89.5 47) rotate(-6)\"><path d=\"M0,2C-4,1 -10,-2 -12,-9C-6,-10 -2,-7 0,-3C2,-7 6,-10 12,-9C10,-2 4,1 0,2Z\" fill=\"#7FC6F1\"/></g><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\" fill=\"#93D3F7\"/><g><clipPath id=\"nw1\"><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\"/></clipPath><g clip-path=\"url(#nw1)\"><path d=\"M49,88a27,17 0 1,1 54,0a27,17 0 1,1 -54,0z\" fill=\"#6FBDEE\" fill-opacity=\"0.42\"/><path d=\"M10,79C13.3,75.1 23.3,76.7 30,76.5C36.7,76.3 43.3,77.4 50,78C56.7,78.6 63.7,79.8 70,80C76.3,80.2 85,75.7 88,79C91,82.3 101,96.5 88,100C75,103.5 23,103.5 10,100C-3,96.5 6.7,82.9 10,79Z\" fill=\"#F6FCFF\"/><path d=\"M30,83Q41,86.5 52,86.5\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37,87.6Q46,89.6 55,89.2\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25,46a15,6.5 0 1,1 30,0a15,6.5 0 1,1 -30,0z\" fill=\"#C2E8FD\" fill-opacity=\"0.75\"/></g></g><g transform=\"translate(56 80) rotate(-42)\"><path d=\"M0,0C4,1 9,5 10,11C5,11 1,7 0,0Z\" fill=\"#7FC6F1\"/></g><path d=\"M24.4,64.8Q29,58.4 33.6,64.8\" fill=\"none\" stroke=\"#1D2742\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M41.9,64.8Q46.5,58.4 51.1,64.8\" fill=\"none\" stroke=\"#1D2742\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.75\"/><path d=\"M47.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.75\"/><path d=\"M31.9,69C33.4,77.6 42.1,77.6 43.5,69Z\" fill=\"#1D2742\"/><path d=\"M34.4,73.9C35.5,76.6 40,76.6 41.1,73.9Q37.8,72.2 34.4,73.9Z\" fill=\"#FF8FA3\"/><path d=\"M61.5,41C60.5,34 58.5,29 53.5,25\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M61.5,41C63.5,34 67.5,29 73.5,26\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M61.5,41L63,26\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M51.8,19.5a5.2,5.2 0 1,1 10.4,0a5.2,5.2 0 1,1 -10.4,0z\" fill=\"#FFFFFF\"/><path d=\"M57,15.5a7,7 0 1,1 14,0a7,7 0 1,1 -14,0z\" fill=\"#FFFFFF\"/><path d=\"M66.6,19.5a4.9,4.9 0 1,1 9.8,0a4.9,4.9 0 1,1 -9.8,0z\" fill=\"#FFFFFF\"/><path d=\"M59.7,21.5a4.8,4.8 0 1,1 9.6,0a4.8,4.8 0 1,1 -9.6,0z\" fill=\"#FFFFFF\"/><path d=\"M56,23.2a9,2.2 0 1,1 18,0a9,2.2 0 1,1 -18,0z\" fill=\"#CFEFFF\" fill-opacity=\"0.85\"/><path d=\"M48,28a1.5,1.5 0 1,1 3,0a1.5,1.5 0 1,1 -3,0z\" fill=\"#FFFFFF\" fill-opacity=\"0.95\"/><path d=\"M76.1,30a1.4,1.4 0 1,1 2.8,0a1.4,1.4 0 1,1 -2.8,0z\" fill=\"#FFFFFF\" fill-opacity=\"0.95\"/><path d=\"M50.4,34.5a1.1,1.1 0 1,1 2.2,0a1.1,1.1 0 1,1 -2.2,0z\" fill=\"#FFFFFF\" fill-opacity=\"0.95\"/><path d=\"M73.5,36a1,1 0 1,1 2,0a1,1 0 1,1 -2,0z\" fill=\"#FFFFFF\" fill-opacity=\"0.95\"/><path d=\"M88,19.6Q89.3,22.7 92.4,24Q89.3,25.3 88,28.4Q86.7,25.3 83.6,24Q86.7,22.7 88,19.6z\" fill=\"#FFD24A\"/><path d=\"M16,31Q16.9,33.1 19,34Q16.9,34.9 16,37Q15.1,34.9 13,34Q15.1,33.1 16,31z\" fill=\"#FFFFFF\" fill-opacity=\"0.95\"/><path d=\"M97,35.6Q97.7,37.3 99.4,38Q97.7,38.7 97,40.4Q96.3,38.7 94.6,38Q96.3,37.3 97,35.6z\" fill=\"#FFD24A\"/>","ok":"<path d=\"M24,97a26,2.8 0 1,1 52,0a26,2.8 0 1,1 -52,0z\" fill=\"#000000\" fill-opacity=\"0.09\"/><path d=\"M72,82C87,82 96,74 97,62L89,59C87,67 82,70 70,69Z\" fill=\"#7FC6F1\"/><g transform=\"translate(93.5 57.5) rotate(24)\"><path d=\"M0,2C-4,1 -10,-2 -12,-9C-6,-10 -2,-7 0,-3C2,-7 6,-10 12,-9C10,-2 4,1 0,2Z\" fill=\"#7FC6F1\"/></g><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\" fill=\"#93D3F7\"/><g><clipPath id=\"nw2\"><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\"/></clipPath><g clip-path=\"url(#nw2)\"><path d=\"M49,88a27,17 0 1,1 54,0a27,17 0 1,1 -54,0z\" fill=\"#6FBDEE\" fill-opacity=\"0.42\"/><path d=\"M10,79C13.3,75.1 23.3,76.7 30,76.5C36.7,76.3 43.3,77.4 50,78C56.7,78.6 63.7,79.8 70,80C76.3,80.2 85,75.7 88,79C91,82.3 101,96.5 88,100C75,103.5 23,103.5 10,100C-3,96.5 6.7,82.9 10,79Z\" fill=\"#F6FCFF\"/><path d=\"M30,83Q41,86.5 52,86.5\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37,87.6Q46,89.6 55,89.2\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25,46a15,6.5 0 1,1 30,0a15,6.5 0 1,1 -30,0z\" fill=\"#C2E8FD\" fill-opacity=\"0.75\"/></g></g><g transform=\"translate(56 80) rotate(-10)\"><path d=\"M0,0C4,1 9,5 10,11C5,11 1,7 0,0Z\" fill=\"#7FC6F1\"/></g><path d=\"M24.7,63a4.3,5.3 0 1,1 8.6,0a4.3,5.3 0 1,1 -8.6,0z\" fill=\"#1D2742\"/><path d=\"M28.6,61a1.8,1.8 0 1,1 3.6,0a1.8,1.8 0 1,1 -3.6,0z\" fill=\"#FFFFFF\"/><path d=\"M26.9,65.1a0.8,0.8 0 1,1 1.6,0a0.8,0.8 0 1,1 -1.6,0z\" fill=\"#FFFFFF\"/><path d=\"M42.2,63a4.3,5.3 0 1,1 8.6,0a4.3,5.3 0 1,1 -8.6,0z\" fill=\"#1D2742\"/><path d=\"M46.1,61a1.8,1.8 0 1,1 3.6,0a1.8,1.8 0 1,1 -3.6,0z\" fill=\"#FFFFFF\"/><path d=\"M44.4,65.1a0.8,0.8 0 1,1 1.6,0a0.8,0.8 0 1,1 -1.6,0z\" fill=\"#FFFFFF\"/><path d=\"M20.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.60\"/><path d=\"M47.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.60\"/><path d=\"M33.1,70.2Q37.8,74.6 42.4,70.2\" fill=\"none\" stroke=\"#1D2742\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M61.5,41L62,34\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"3.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M54.9,30a3.6,3.6 0 1,1 7.2,0a3.6,3.6 0 1,1 -7.2,0z\" fill=\"#FFFFFF\"/><path d=\"M59.4,28a4.6,4.6 0 1,1 9.2,0a4.6,4.6 0 1,1 -9.2,0z\" fill=\"#FFFFFF\"/><path d=\"M65.3,30.5a3.2,3.2 0 1,1 6.4,0a3.2,3.2 0 1,1 -6.4,0z\" fill=\"#FFFFFF\"/>","mask":"<path d=\"M7.6,40a2.4,2.4 0 1,1 4.8,0a2.4,2.4 0 1,1 -4.8,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M95.9,26a2.1,2.1 0 1,1 4.2,0a2.1,2.1 0 1,1 -4.2,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M4.3,62a1.7,1.7 0 1,1 3.4,0a1.7,1.7 0 1,1 -3.4,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M101.4,78a1.6,1.6 0 1,1 3.2,0a1.6,1.6 0 1,1 -3.2,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M12.5,92a1.5,1.5 0 1,1 3,0a1.5,1.5 0 1,1 -3,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M58.4,12a1.6,1.6 0 1,1 3.2,0a1.6,1.6 0 1,1 -3.2,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M82.4,96a1.6,1.6 0 1,1 3.2,0a1.6,1.6 0 1,1 -3.2,0z\" fill=\"#4A5262\" fill-opacity=\"0.45\"/><path d=\"M24,97a26,2.8 0 1,1 52,0a26,2.8 0 1,1 -52,0z\" fill=\"#000000\" fill-opacity=\"0.09\"/><path d=\"M72,82C87,82 96,74 97,62L89,59C87,67 82,70 70,69Z\" fill=\"#7FC6F1\"/><g transform=\"translate(93.5 57.5) rotate(24)\"><path d=\"M0,2C-4,1 -10,-2 -12,-9C-6,-10 -2,-7 0,-3C2,-7 6,-10 12,-9C10,-2 4,1 0,2Z\" fill=\"#7FC6F1\"/></g><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\" fill=\"#93D3F7\"/><g><clipPath id=\"nw3\"><path d=\"M16,66C16.4,61.2 18.5,53.4 22,49C25.5,44.6 31.5,41.2 37,39.5C42.5,37.8 49.3,37.9 55,39C60.7,40.1 66.7,42.8 71,46C75.3,49.2 79.2,53.7 81,58C82.8,62.3 83.5,67.7 82,72C80.5,76.3 77,81.2 72,84C67,86.8 58.8,88.6 52,89C45.2,89.4 36.4,88.3 31,86.5C25.6,84.7 22,81.4 19.5,78C17,74.6 15.6,70.8 16,66Z\"/></clipPath><g clip-path=\"url(#nw3)\"><path d=\"M49,88a27,17 0 1,1 54,0a27,17 0 1,1 -54,0z\" fill=\"#6FBDEE\" fill-opacity=\"0.42\"/><path d=\"M10,79C13.3,75.1 23.3,76.7 30,76.5C36.7,76.3 43.3,77.4 50,78C56.7,78.6 63.7,79.8 70,80C76.3,80.2 85,75.7 88,79C91,82.3 101,96.5 88,100C75,103.5 23,103.5 10,100C-3,96.5 6.7,82.9 10,79Z\" fill=\"#F6FCFF\"/><path d=\"M30,83Q41,86.5 52,86.5\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37,87.6Q46,89.6 55,89.2\" fill=\"none\" stroke=\"#DDF1FC\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25,46a15,6.5 0 1,1 30,0a15,6.5 0 1,1 -30,0z\" fill=\"#C2E8FD\" fill-opacity=\"0.75\"/></g></g><g transform=\"translate(56 80) rotate(-10)\"><path d=\"M0,0C4,1 9,5 10,11C5,11 1,7 0,0Z\" fill=\"#7FC6F1\"/></g><path d=\"M24.7,63a4.3,5.3 0 1,1 8.6,0a4.3,5.3 0 1,1 -8.6,0z\" fill=\"#1D2742\"/><path d=\"M28.6,61a1.8,1.8 0 1,1 3.6,0a1.8,1.8 0 1,1 -3.6,0z\" fill=\"#FFFFFF\"/><path d=\"M26.9,65.1a0.8,0.8 0 1,1 1.6,0a0.8,0.8 0 1,1 -1.6,0z\" fill=\"#FFFFFF\"/><path d=\"M42.2,63a4.3,5.3 0 1,1 8.6,0a4.3,5.3 0 1,1 -8.6,0z\" fill=\"#1D2742\"/><path d=\"M46.1,61a1.8,1.8 0 1,1 3.6,0a1.8,1.8 0 1,1 -3.6,0z\" fill=\"#FFFFFF\"/><path d=\"M44.4,65.1a0.8,0.8 0 1,1 1.6,0a0.8,0.8 0 1,1 -1.6,0z\" fill=\"#FFFFFF\"/><path d=\"M20.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.60\"/><path d=\"M47.1,70a4.4,2.6 0 1,1 8.8,0a4.4,2.6 0 1,1 -8.8,0z\" fill=\"#FF8FA3\" fill-opacity=\"0.60\"/><path d=\"M27.1,70Q23.1,66.4 18.8,66\" fill=\"none\" stroke=\"#1D2742\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M48.4,70Q52.4,66.4 57.2,65.6\" fill=\"none\" stroke=\"#1D2742\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26.8,68.6Q37.8,64.4 48.8,68.6L47.8,75.8Q37.8,81.4 27.8,75.8Z\" fill=\"#FFFFFF\"/><path d=\"M37.8,65.6Q38.4,72.4 37.8,79.2L47.8,75.8L48.8,68.6Q43.2,66.2 37.8,65.6Z\" fill=\"#E6EFF8\"/><path d=\"M26.8,68.6Q37.8,64.4 48.8,68.6L47.8,75.8Q37.8,81.4 27.8,75.8Z\" fill=\"none\" stroke=\"#8FA6BF\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37.8,66Q38.4,72.4 37.8,78.8\" fill=\"none\" stroke=\"#AFC0D2\" stroke-width=\"1.0\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"};
  var css = document.createElement('style');
  css.textContent = '#ow{margin:18px 0 26px}#owsel{font:inherit;font-weight:700;box-sizing:border-box;width:100%;padding:10px 14px 10px 40px;border-radius:14px;border:1px solid var(--line);background:var(--card) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2718%27 height=%2718%27 fill=%27none%27 stroke=%27%237a8594%27 stroke-width=%272.4%27 stroke-linecap=%27round%27%3E%3Ccircle cx=%277.5%27 cy=%277.5%27 r=%275.5%27/%3E%3Cpath d=%27M12 12l4.5 4.5%27/%3E%3C/svg%3E") no-repeat 14px 50%;color:var(--fg);text-overflow:ellipsis}#owsel:focus{outline:3px solid var(--acc);outline-offset:1px}' +
    '.owc{border-radius:26px;overflow:hidden;background:var(--card);margin-top:12px}.owh{padding:12px 20px 13px;color:#fff;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.owh b{font-size:1.5rem;line-height:1.2;letter-spacing:-.5px}.owh strong{font-size:1.05rem;margin-inline-end:4px}.owh span{padding:2px 10px;border-radius:10px;background:rgba(0,0,0,.18);font-size:.84rem;font-weight:700}.owh p{flex-basis:100%;margin:2px 0 0;font-size:.84rem;opacity:.95}' +
    '.owa{position:relative;padding:20px 20px 18px;color:#1B2430;overflow:hidden}.owa>i{display:inline-flex;width:44px;height:44px;border-radius:22px;align-items:center;justify-content:center;vertical-align:middle}.owa>small{margin-inline-start:10px;font-size:1rem;font-weight:700;color:#3A4654;vertical-align:middle}.owa>strong{display:block;margin-top:10px;font-size:2.1rem;line-height:1.2;letter-spacing:-.5px;padding-inline-end:104px;text-wrap:balance}.owa>p{margin:8px 0 0;font-size:.92rem;color:#3A4654;padding-inline-end:100px}.owa .oww{position:absolute;inset-inline-end:8px;top:14px;width:118px;height:118px}.owa .ows{margin-top:16px}.owa .ows u{color:#3A4654}.owa .owe,.owa>p.owe{padding:0;margin:12px 0 0;font-size:.95rem;color:#1B2430}.owb{padding:16px}.owb:empty{display:none}.owr{display:inline-block}.owg button:last-child:nth-child(odd){grid-column:1/-1}@media(min-width:680px){.owg button:last-child:nth-child(odd){grid-column:auto}}@media(max-width:360px){.owa .oww{width:92px;height:92px;top:26px}.owa>strong{font-size:1.8rem;padding-inline-end:84px}.owa>p{padding-inline-end:0}}.owb h2{margin:0 4px 10px!important;font-size:1.15rem}.owg{display:grid;grid-template-columns:1fr 1fr;gap:9px}@media(min-width:680px){.owg{grid-template-columns:repeat(4,1fr)}}' +
    '.owg button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:9px;border-radius:20px;padding:10px;min-height:70px;color:#1B2430}.owg button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}.owg button[aria-expanded=true]{box-shadow:inset 0 0 0 2px #1B2430}' +
    '.owg i{flex:none;width:40px;height:40px;border-radius:20px;display:flex;align-items:center;justify-content:center}.owg small{display:block;font-size:.8rem;color:#3A4654;line-height:1.3}.owg em{display:block;font-style:normal;font-weight:800;font-size:.96rem;line-height:1.3}' +
    '.owd{margin-top:10px;padding:14px;border-radius:18px;background:var(--bg)}.owd b{display:block;margin-bottom:8px}.ows{display:flex;gap:2px}.ows u{flex:1;text-decoration:none;font-size:.68rem;color:var(--mut);text-align:center;white-space:nowrap}.ows u:before{content:"";display:block;height:24px;border-radius:4px;background:var(--k);margin-bottom:4px;opacity:var(--o,1);box-shadow:var(--r,none)}' +
    '.owd p.owe{font-size:.95rem;color:var(--fg);margin:12px 0 0}.owd p,.own{font-size:.84rem;color:var(--mut);margin:8px 0 0}.own{padding:0 6px}.owf a{display:inline-block;padding:6px 0;font-size:.84rem;overflow-wrap:anywhere}.owa>p.owf{padding-inline-end:0;margin-top:6px}.owa>p.owf a{color:#1B2430}' + (ja ? '.owg em,.owa>strong{word-break:auto-phrase}' : '');
  css.textContent += '.owt{display:flex;gap:8px;align-items:center}.owq{position:relative;flex:1 1 auto;min-width:0;max-width:380px}#owl{position:absolute;z-index:9;left:0;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;border-radius:16px;border:1px solid var(--line);background:var(--bg);box-shadow:0 12px 34px rgba(0,0,0,.18);max-height:min(60vh,430px);overflow:auto}#owl[hidden]{display:none}#owl li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;padding:6px 12px;margin:0;border-radius:11px;cursor:pointer;line-height:1.3}#owl li[aria-selected=true],#owl li[id]:hover{background:var(--card)}#owl b{font-weight:700;overflow-wrap:anywhere}#owl small{color:var(--mut);font-size:.82rem;text-align:end}#owl .nil{cursor:default;color:var(--mut);font-size:.9rem}#owshare{flex:none}#owshare{font:inherit;font-weight:700;padding:10px 16px;border-radius:14px;border:1px solid var(--line);background:transparent;color:var(--fg);cursor:pointer}';
  css.textContent += '.ow3{margin-top:12px;padding:12px 8px 10px;border-radius:18px;background:var(--bg)}.ow3 p{margin:0 4px 8px;font-size:.84rem;color:var(--mut)}.ow3 div{display:grid;gap:2px 0;text-align:center;align-items:center}.ow3 span{font-size:.8rem;color:var(--mut);white-space:nowrap}.ow3 svg{display:block;margin:0 auto}.ow3 b{font-size:.95rem}.ow3 em{font-style:normal;font-weight:700;font-size:.82rem;margin:4px 1.5px 0;padding:3px 0;border-radius:9px;background:var(--card);color:var(--fg)}.ow3 em.hi{background:#FFC928;color:#1B2430}.owp{display:flex;gap:8px;align-items:center;margin:12px 6px 0;font-size:.92rem}.owp i{flex:none;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#FFE38A 0 18%,#FFCA28 19% 52%,#F9A825 53%)}@media(max-width:360px){.ow3 span{font-size:.72rem}.ow3 svg{width:26px}}';
  document.head.appendChild(css);
  // a link shared from the app: its store button is counted as a share
  if (/[?&]s=app\b/.test(location.search)) document.querySelectorAll('a.cta[href*="com.ditail.honestair"]').forEach(function (a) { a.href = a.href.replace(/utm_content%3D[a-z-]+/, 'utm_content%3Dshare'); });
  var byId = {}; C.forEach(function (c) { byId[c[0]] = c; });
  var JN = {}, JP = {}, jt = [], HOME = box.getAttribute('data-home') || (ja ? 'laundry' : 'window'); // v4s: the dog page asks about the dog. Japanese names, prefectures, and towns answered with the closest place
  var MAIN = [["tokyo","Tokyo","JP","Asia/Tokyo","",6,"東京","東京都"],["osaka","Osaka","JP","Asia/Tokyo","",3,"大阪","大阪府"],["yokohama","Yokohama","JP","Asia/Tokyo","",6,"横浜","神奈川県"],["nagoya","Nagoya","JP","Asia/Tokyo","",4,"名古屋","愛知県"],["sapporo","Sapporo","JP","Asia/Tokyo","",8,"札幌","北海道"],["fukuoka","Fukuoka","JP","Asia/Tokyo","",1,"福岡","福岡県"],["sendai","Sendai","JP","Asia/Tokyo","",7,"仙台","宮城県"],["hiroshima","Hiroshima","JP","Asia/Tokyo","",2,"広島","広島県"]]; if (ja) MAIN.forEach(function (c) { byId[c[0]] = byId[c[0]] || c; JN[c[0]] = c[6]; JP[c[0]] = c[7]; });
  // the other places and, in Korean, which district a town belongs to
  var all = null, towns = {}, asked = null, off = false, first = {}, rank = {}; // rank = the order of the list, big places first
  C.forEach(function (c, i) { first[c[0]] = rank[c[0]] = i + 1; });
  function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); }
  function full(cb) {
    if (all) return cb();
    if (!asked) asked = Promise.all([get('/assets/nf-places.json?v=1'), ko ? get('/assets/nf-towns-kr.json?v=1') : ja ? get('/assets/nf-places-ja.json?v=1') : {}]).then(function (r) { if (ja) { JN = r[1].n; JP = r[1].p; jt = r[1].t; } r[0].p.forEach(function (c, i) { byId[c[0]] = c; rank[c[0]] = rank[c[0]] || i + (!ko && c[2] === 'KR' ? 3000 : 1); }); all = r[0].p; towns = ko ? r[1] : {}; });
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
    return ko ? 'seoul' : ja ? 'tokyo' : 'london';
  }
  function name(c) { return ko ? c[4] || c[1] : ja ? JN[c[0]] || J1[c[0]] || c[1] : c[1]; }
  var land = {}, lands = null; try { lands = new Intl.DisplayNames([lang], { type: 'region' }); } catch (e) { }
  function country(cc) { if (!land[cc]) { try { land[cc] = lands ? lands.of(cc) : cc; } catch (e) { land[cc] = cc; } } return land[cc]; }
  function norm(x) { return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[\s'’.·-]+/g, ''); }
  /** 0 the name itself, 1 begins with it, 2 a word of it does, 3 has it somewhere */
  function fits(c, q) {
    if (!c.s) c.s = [c[4], c[1], ja ? name(c) : ''].concat(c[6] ? c[6].split('|') : []).filter(Boolean).map(function (x) { return [norm(x), x.split(/[\s-]+/).map(norm)]; });
    var b = 9; c.s.forEach(function (t) { var p = t[0].indexOf(q); if (p >= 0) b = Math.min(b, p === 0 ? (t[0].length === q.length ? 0 : 1) : t[1].some(function (w) { return w.indexOf(q) === 0; }) ? 2 : 3); });
    return b;
  }
  var BIG = ['london', 'new-york', 'los-angeles', 'toronto', 'sydney', 'delhi', 'singapore', 'tokyo'];
  function where(c) { return ja && c[2] === 'JP' ? JP[c[0]] || '日本' : ko && c[2] === 'KR' && typeof c[3] === 'string' && c[3].indexOf('/') < 0 ? (name(c).indexOf(c[3]) === 0 ? '' : c[3]) : country(c[2]); }
  // kana as it is typed: "よこはま" and "おおさか" find Yokohama and Osaka (long vowels are not written in the English names)
  var KANA = {}; if (ja) { 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゃya ゅyu ょyo'.split(' ').forEach(function (x) { KANA[x[0]] = x.slice(1); }); }
  function roman(t) {
    var h = t.replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }), out = '';
    for (var i = 0; i < h.length; i++) {
      var c = h[i], v = KANA[c];
      if (c === 'っ') { var n = KANA[h[i + 1]]; if (n) out += n[0] === 'c' ? 't' : n[0]; continue; }
      if (c === 'ー') continue;
      if (!v) return '';
      if ('ゃゅょ'.indexOf(c) >= 0 && out.slice(-1) === 'i') out = out.slice(0, -1) + (/(sh|ch|j)i$/.test(out) ? v.slice(1) : v); else out += v;
    }
    return out.replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u').replace(/n([bmp])/g, 'm$1');
  }
  function flat(x) { return x.replace(/ou/g, 'o').replace(/oo/g, 'o').replace(/uu/g, 'u').replace(/n([bmp])/g, 'm$1'); }
  function findJa(text, q) { // Japanese places and towns first, by name, reading or prefecture; then the rest of the world by name
    var r = roman(text.replace(/[\s　]+/g, '')), hit = [], bare = q.replace(/[市区町村都府県]$/, '') || q;
    (all || C.concat(MAIN.filter(function (c) { return !first[c[0]]; }))).forEach(function (c) {
      var b = fits(c, q); if (b > 2 && bare !== q) b = Math.min(b, fits(c, bare));
      if (c[2] === 'JP') {
        if (r && b > 1) { var e = flat(norm(c[1])); if (e === r) b = 0; else if (e.indexOf(r) === 0) b = Math.min(b, 1); }
        if (b > 2 && JP[c[0]] && JP[c[0]].indexOf(q) === 0) b = 2.5;
      }
      if (b < (c[2] === 'JP' ? 3 : 3.5)) hit.push([c[2] === 'JP' ? b : b + 1.4, rank[c[0]] || 9999, [c[0], name(c), where(c)]]);
    });
    jt.forEach(function (t, i) { var b = t[0] === text || t[0] === q ? 0 : t[0].indexOf(q) === 0 || t[0].indexOf(bare) === 0 ? 1.2 : 9; if (r && b > 1) { var e = flat(norm(t[1])); if (e === r) b = 0.5; else if (e.indexOf(r) === 0) b = Math.min(b, 1.3); } if (b < 9 && byId[t[2]]) hit.push([b, 100 + i, [t[2], t[0], name(byId[t[2]]) + 'のデータ' + (t[3] ? '（' + t[3] + ' km）' : '')]]); });
    hit.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    return hit.slice(0, 8).map(function (h) { return h[2]; });
  }
  function find(text) { // at most eight lines: [id, name, where]
    var q = norm(text), here = (byId[city] || [])[2];
    if (ja) return q ? findJa(text, q) : MAIN.map(function (c) { return [c[0], name(c), where(byId[c[0]])]; });
    if (!q) return C.slice().sort(function (a, b) { function v(c) { return c[2] === here ? first[c[0]] : BIG.indexOf(c[0]) >= 0 ? 500 + BIG.indexOf(c[0]) : 1000 + first[c[0]]; } return v(a) - v(b); }).slice(0, 8).map(function (c) { return [c[0], name(c), where(byId[c[0]])]; });
    var hit = []; (all || C).forEach(function (c) { var b = fits(c, q); if (b < 9) hit.push([b, c[2] === (ko ? 'KR' : here) ? 0 : 1, rank[c[0]], c]); });
    hit.sort(function (a, b) { for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; });
    var out = hit.map(function (h) { return [h[3][0], name(h[3]), where(h[3]), h[0]]; }), t = [];
    if (/[가-힣]/.test(q)) for (var id in towns) { var w = towns[id].split(' ').filter(function (x) { return x.indexOf(q) === 0; })[0]; if (w && byId[id]) t.push([id, w, name(byId[id]), w.length]); }
    t.sort(function (a, b) { return a[3] - b[3]; });
    var strong = out.filter(function (o) { return o[3] < 3; }), weak = out.filter(function (o) { return o[3] === 3; });
    return strong.slice(0, t.length ? 5 : 8).concat(t).concat(weak).slice(0, 8);
  }
  var city = pick(), open = null, last = null;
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
  function go(id) { city = id; open = null; store(id); shown(); shut(); try { history.replaceState(null, '', location.pathname + '?city=' + id); } catch (e) { } load(); }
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
    var line = name(byId[city]) + (a && !(a.age >= 6) ? ' · ' + (HOME === 'dog' ? ['dog', 'walk'] : ja ? ['laundry', 'window'] : ['window', 'run']).map(function (i) { return S.act[i] + ': ' + phrase(say(i, a, Date.now()), a, Date.now()); }).join(' · ') : '');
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
  /** 0 clear, 1 cloudy, 2 rain, 3 rain or snow, 4 snow */
  function sky(w, night) {
    var cloud = '<path fill="#9DB0C4" d="M7.5 15.5a4.2 4.2 0 0 1-.4-8.4A6.2 6.2 0 0 1 19 6.4a4.6 4.6 0 0 1 1.2 9.1z"' + (w === 1 ? ' transform="translate(-2.2 .8) scale(1.16)"' : '') + '/>';
    var drop = function (x) { return '<path stroke="#1E88E5" stroke-width="2" stroke-linecap="round" d="M' + (x + .8) + ' 18.6l-1.6 4.2"/>'; };
    var flake = function (x, y) { return '<path stroke="#4A9BE0" stroke-width="1.2" stroke-linecap="round" d="M' + x + ' ' + (y - 2.2) + 'v4.4M' + (x - 1.9) + ' ' + (y - 1.1) + 'l3.8 2.2M' + (x - 1.9) + ' ' + (y + 1.1) + 'l3.8-2.2"/>'; };
    var in1 = w === 0 ? night ? '<path fill="#F2B632" d="M16.6 5.2A8.6 8.6 0 1 0 21 17.4 7.6 7.6 0 0 1 16.6 5.2z"/>' : '<circle cx="14" cy="13" r="5.2" fill="#F7A400"/><path stroke="#F7A400" stroke-width="2" stroke-linecap="round" d="M14 2.8v1.8M14 21.4v1.8M3.8 13h1.8M22.4 13h1.8M6.8 5.8l1.3 1.3M19.9 18.9l1.3 1.3M6.8 20.2l1.3-1.3M19.9 7.1l1.3-1.3"/>'
      : w === 1 ? cloud : w === 2 ? cloud + drop(8.5) + drop(13.5) + drop(18.5) : w === 3 ? cloud + drop(8.5) + flake(13.6, 21.3) + drop(18.7) : cloud + flake(8, 20.3) + flake(13.6, 22) + flake(19.2, 20.3);
    return '<svg viewBox="0 0 28 26" width="30" height="28" aria-hidden="true">' + in1 + '</svg>';
  }
  /** Japan: the weather of every three hours and the chance of rain of every six, as the JMA issues them; nothing is worked out in between. */
  function three(a, now) {
    var h = a.wx && a.wx.src === 'JMA' && a.wx.h3; if (!h || !h.w) return '';
    var T = 3 * H, t0 = Date.parse(h.t0), l = []; h.w.split('').forEach(function (w, i) { if (t0 + (i + 1) * T > now) l.push({ t: t0 + i * T, w: +w, d: (h.t || [])[i] }); }); l = l.slice(0, 8);
    if (l.length < 3) return '';
    var said = [], g = '';
    l.forEach(function (x, i) { var q = wall(x.t, a.tz).h; said.push(S.hr(q) + ' ' + S.sky[x.w] + (x.d != null ? ' ' + x.d + '°' : '')); g += '<span style="grid-area:1/' + (i + 1) + '">' + S.hr(q) + '</span><span style="grid-area:2/' + (i + 1) + '">' + sky(x.w, q < 6 || q >= 18) + '</span><b style="grid-area:3/' + (i + 1) + '">' + (x.d != null ? x.d + '°' : '') + '</b>'; });
    var p = a.wx.pop6, end = l[l.length - 1].t + T; if (p && p.p) p.p.forEach(function (v, i) {
      var b = Date.parse(p.t0) + i * 2 * T, e = Math.min(b + 2 * T, end); b = Math.max(b, l[0].t); if (e - b < T) return;
      var c = Math.round((b - l[0].t) / T) + 1, n = Math.round((e - b) / T); said.push(S.pop + ' ' + S.hr(wall(b, a.tz).h) + '–' + S.hr(wall(e, a.tz).h) + ' ' + v + '%');
      g += '<em class="' + (v >= 50 ? 'hi' : '') + '" style="grid-area:4/' + c + '/5/' + (c + n) + '">' + v + '%</em>';
    });
    return '<div class="ow3"><p>' + esc(S.three) + '</p><div role="img" aria-label="' + esc(said.join(', ')) + '" style="grid-template-columns:repeat(' + l.length + ',1fr)">' + g + '</div></div>';
  }
  function pollenLine(a, now) {
    var y = a.pol; if (!y) return '';
    var p = cedar(a, now), at = ko ? 'ko' : ja ? 'at' : 'en', d = wall(now, a.tz).d.split('-').map(Number), t = '';
    if (p) t = f(S.pol, S.ranks[p.rank]) + (p.now ? S.polOf(p.now.d.split('-').map(Number), p.now[at] || p.now.at, p.now.n) : S.polUsual);
    else if (d[1] === 12 || d[1] <= 4) { var st = y.st.slice().sort()[y.st.length >> 1].split('-').map(Number); if (d[1] === 12 || Date.UTC(d[0], d[1] - 1, d[2]) < Date.UTC(d[0], st[0] - 1, st[1])) t = S.polStart(st[0], st[1]); }
    return t ? '<p class="owp"><i></i><span>' + esc(t) + ' · <a href="' + S.polPage[0] + '">' + S.polPage[1] + '</a></span></p>' : '';
  }
  /** No hour ahead is forecast wet, yet how likely is rain? What keeps the washing in or ends it ("Rain 60% · 14:00-16:00"), or the chance while it
      would hang outside: from now, or from the hour it may go out, to the end of that day. The same rule as the app's Can.odds. */
  function odds(o, a, now) {
    var hs = a.wx.hours.filter(function (h) { return h.t + H > now; }), hr = function (t) { var w = wall(t, a.tz); return S.hour(w.h, w.m); };
    function line(c, t) {
      var d = a.wx.days.filter(function (x) { return x.d === wall(t, a.tz).d; })[0], word = S.wx[wxIndex(d ? d.wmo : a.wx.code) === 5 ? 5 : 4] + ' ';
      if (c == null) return !d ? null : d.pop != null ? word + Math.round(d.pop) + '%' : d.rain_mm != null ? word + (d.rain_mm < 0.05 ? '0' : one(d.rain_mm)) + ' mm' : null;
      return word + (d && d.pop != null && Math.floor(d.pop / 10) === Math.floor(c / 10) ? Math.round(d.pop) : c) + '%';
    }
    if (o.by === 'wet' || o.turnBy === 'wet') {
      var run = []; hs.some(function (h) { if (h.c >= 50) run.push(h); else return run.length > 0; return false; });
      return run.length ? line(Math.max.apply(null, run.map(function (h) { return h.c; })), run[0].t) + ' · ' + hr(run[0].t) + (ko || ja ? '~' : '–') + hr(run[run.length - 1].t + H) : null;
    }
    var from = o.v === YES ? now : o.turn; if (!from) return null;
    var day = wall(from, a.tz).d, out = hs.filter(function (h) { return h.t + H > from && wall(h.t, a.tz).d === day; });
    return line(out.length >= 3 && out.every(function (h) { return h.c != null; }) ? Math.max.apply(null, out.map(function (h) { return h.c; })) : null, from);
  }
  /** What an answer rests on: the better hour further off, the pollen, the air, the rain. */
  function reasons(o, a, now, main) {
    var why = [], src = a.wx ? { KMA: ko ? '기상청' : ja ? '韓国気象庁' : 'KMA', JMA: ko ? '일본 기상청' : ja ? '気象庁' : 'JMA' }[a.wx.src] || a.wx.src : '';
    var later = phrase(o, a, now, true); if (later !== phrase(o, a, now)) why.push(later);
    var ced = o.by === 'pollen' ? cedar(a, now) : null; if (ced) why.push(f(S.pol, S.ranks[ced.rank]));
    if (o.by === 'dark') why.push(S.dark);
    if (o.id !== 'car' && !(main && o.by !== 'air')) why.push(S.of(one(a.ratio)) + ' (' + S.grades[a.g] + ')');
    if (a.wx) {
      if (main && HOME === 'dog' && o.by !== 'temp' && a.wx.f != null) why.push(f(S.feels, deg(a.wx.f, a))); // the dog page is about the temperature
      if (o.by === 'temp') { var cold = o.id === 'laundry' || o.id === 'car'; why.push(f(cold ? S.temp : S.feels, deg(cold ? a.wx.t : a.wx.f, a))); }
      var nx = a.wx.hours.filter(function (t) { return t.t > now && t.t < now + 24 * H && t.p > 0; })[0];
      if (wetCode(a.wx.code)) why.push(f(S.now, S.wx[wxIndex(a.wx.code)]) + ' (' + src + ')'); else if (nx) { var w = wall(nx.t, a.tz); why.push(S.wx[nx.p === 2 ? 5 : 4] + ' ' + f(w.d === wall(now, a.tz).d ? S.at : S.atT, S.hour(w.h, w.m)) + ' (' + src + ')'); }
      else if (o.id === 'laundry') { var ch = odds(o, a, now); if (ch) why.push(ch + ' (' + src + ')'); }
    }
    if (o.turnBy === 'air' || o.least != null || (o.slots.length > 1 && o.id !== 'laundry')) why.push(S.model);
    return why.map(function (t, i) { return '<span class="owr">' + esc(t) + (i < why.length - 1 ? '\u00a0·' : '') + '</span> '; }).join('');
  }
  /** The next hours in the answer's colours, and what helps with this one thing. */
  function more(o, a) {
    var h = '', cool = HOME === 'dog' && o.id === 'dog' && o.v !== NO && a.wx ? a.wx.f : null;
    if (o.slots.length > 1) h += '<div class="ows">' + o.slots.map(function (s, i) { return '<u style="--k:' + DEEP[s.v] + (o.least != null && s.t !== o.least ? ';--o:.45' : '') + (s.t === o.least ? ';--r:inset 0 0 0 2px var(--fg)' : '') + '">' + (i % 3 === 0 ? pad(wall(s.t, a.tz).h) : '&nbsp;') + '</u>'; }).join('') + '</div>';
    if (cool != null && cool <= 7) h += '<p class="owe">' + esc(cool <= 0 ? S.tiny : S.coat) + '</p>'; // 45 °F and freezing, where PetMD's vet draws the line for small and thin-coated dogs
    if (o.by === 'pollen' && (o.id === 'window' || o.id === 'laundry')) h += '<p class="owe">' + esc(o.id === 'window' ? S.lace : S.inside) + '</p>';
    var mm = o.id === 'window' && o.v !== NO && o.by !== 'pollen' ? mins(a, o.v) : null, b = o.v === SHORT ? brief(o, a) : ''; if (b && b !== phrase(o, a, Date.now()) && !mm) h += '<p class="owe"><strong>' + esc(cap(o, a, SHORT) ? f(S.now, b) : b) + '</strong></p>'; if (mm) h += '<p class="owe"><strong>' + esc(f(S.open, mm)) + '</strong>' + (drier(a) ? '<br>' + esc(S.dry) : '') + '</p>';
    return h;
  }
  function draw() {
    var now = Date.now(), a = last && last.rec ? read(last.rec, now) : null;
    if (!a) return msg(S.none);
    var ids = Object.keys(S.act).filter(function (i) { return a.wx || (i !== 'laundry' && i !== 'car'); }), q = wall(a.at, a.tz), n = usAqi(a.pm25, a.pm10);
    var krN = a.kr ? Math.max(a.kr.pm25 || 0, a.kr.pm10 || 0) : 0, dark = a.g === 4;
    var from = a.src === 'station' ? esc(a.station || '') + ' ' + S.station + (a.km != null ? ' (' + a.km.toFixed(1) + S.km + ')' : '') : a.src === 'fit' ? S.near : S.mod;
    var says = a.age != null && a.age >= 6 ? [] : ids.map(function (i) { return say(i, a, now); });
    // the question of the page first, answered; then the air it rests on, then everything else
    var top = says.filter(function (s) { return s.id === HOME; })[0] || says[0], h = '';
    if (top) h = '<div class="owa" style="background:' + TINT[top.v] + '"><svg class="oww" viewBox="0 0 108 108" aria-hidden="true">' + WHALE[top.v === YES ? 'happy' : top.v === NO && (top.by === 'air' || top.by === 'pollen') ? 'mask' : 'ok'] + '</svg><i style="background:' + DEEP[top.v] + '">' + (ICON[top.id] || '') + '</i><small>' + S.act[top.id] + '</small><strong>' + esc(phrase(top, a, now)) + '</strong><p>' + reasons(top, a, now, true) + '</p>' + more(top, a) + source(top, a) + '</div>';
    var air = '<div class="owh" style="background:' + SKY[a.g] + (dark ? ';color:#212121' : '') + '"><b>' + esc(S.x(one(a.ratio))) + '</b><strong>' + S.air + S.grades[a.g] + '</strong>' + (n != null ? '<span>' + S.aqi + (n > 500 ? '500+' : n) + '</span>' : '') + (krN ? '<span>' + S.kr + S.krg[krN - 1] + '</span>' : '') +
      '<p>PM2.5 ' + (a.pm25 != null ? Math.round(a.pm25 * 10) / 10 : '–') + (a.pm10 != null ? ' · PM10 ' + Math.round(a.pm10) : '') + ' µg/m³ · ' + from + ' · ' + f(S.reading, S.hour(q.h, q.m)) + '</p></div>';
    var sea = pollenLine(a, now) + three(a, now), rest = says.filter(function (s) { return s !== top; }), g = '';
    if (rest.length) {
      g = '<h2>' + S.title + '</h2><div class="owg">' + rest.map(function (s) { return '<button data-id="' + s.id + '" aria-expanded="' + (open === s.id) + '" style="background:' + TINT[s.v] + '"><i style="background:' + DEEP[s.v] + '">' + (ICON[s.id] || '') + '</i><span><small>' + S.act[s.id] + '</small><em>' + esc(phrase(s, a, now)) + '</em></span></button>'; }).join('') + '</div>';
      var o = rest.filter(function (s) { return s.id === open; })[0];
      g += o ? '<div class="owd"><b>' + S.act[o.id] + ' · ' + esc(phrase(o, a, now)) + '</b>' + more(o, a) + '<p>' + reasons(o, a, now) + '</p>' + source(o, a) + '</div>' : '<p class="own">' + S.more + '</p>';
    }
    h += ja ? '<div class="owb">' + sea + '</div>' + air + '<div class="owb">' + g : air + '<div class="owb">' + g + sea;
    if (a.lim.indexOf('forecast') >= 0) h += '<p class="own">' + (a.cc === 'JP' && a.wx ? S.limJP : S.limited) + '</p>';
    var at = last.attr.map(function (t) { return t.replace(/^(자료|Data): |^出典：/, ''); });
    h += '<details class="own"><summary>' + S.src + '</summary>' + at.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</details></div>';
    out.innerHTML = h;
  }
  shown();
  // a link or an earlier choice outside the 108 cities: the list first, then that place
  var other = asks && !byId[asks] ? asks : !asks && saved && !byId[saved] ? saved : null;
  if (other) full(function () { if (byId[other]) city = other; shown(); load(); }); else load();
  setInterval(function () { if (!document.hidden) load(); }, 20 * 60000);
})();
