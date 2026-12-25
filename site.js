// 가게 정보: 주문마다 프로그램이 이 칸들만 바꿔 넣는다. 비어 있으면 시안으로 보고 안내만 띄운다.
const 설정 = {
  상호: '숲마루 스테이',
  전화: '',            // 예: '010-1234-5678'
  문자번호: '',        // 문자를 받을 폰 번호. 비우면 전화 번호로 받는다(폰 번호일 때만 문자 단추가 보인다)
  카톡: '',            // 카카오톡 채널 채팅 주소. 예: 'http://pf.kakao.com/_abcd/chat'
  카톡아이디: '',      // 아래쪽에 보일 채널 이름. 예: '@숲마루스테이'
  인스타: '',          // 인스타그램 주소. 예: 'https://instagram.com/supgyeol.stay'
  인스타아이디: '',    // 보일 이름. 예: '@supgyeol.stay'
  예약링크: '',        // 네이버 예약처럼 바로 예약하는 곳 주소. 있으면 "바로 예약" 단추가 보인다
  대표: '',            // 개인정보 보호책임자 이름
  주소: '',
  사업자번호: '',
  신고번호: '',        // 농어촌민박·숙박업 신고(등록) 번호. 비면 그 줄이 안 보인다
  입금계좌: '',        // 예: '농협 000-0000-0000-00 홍길동'. 비면 그 줄이 안 보인다
  시행일: '2026년 12월 23일',
  상담시간: '오전 9시 – 밤 9시',   // 전화 받는 시간
  주차: '',            // 예: '객실 앞에 한 대씩'
  알림띠: '',          // 맨 위 띠에 보일 글. 예: '1월 평일 2박부터 10% 덜 받아요'. 비면 띠가 안 보인다
  서버: '',            // 예약함 프로그램. 실제 홈페이지는 'box.php'. 비면 시안(문의가 안 보내지고 예시만 보임)
  시안: true,          // 실제 홈페이지는 false: 예시 소식·후기와 안내 글이 모두 숨는다
  // 문의 칸마다 예약함과 알림 메일에 보일 이름(적은 차례대로 보인다)
  문의칸: {이름:'이름', 연락처:'연락처', 공사:'객실', 시기:'날짜·요금', 평수:'인원', 지역:'추가 신청', 말:'하고 싶은 말', 동의:'동의'},
};

// 아래 작은 알림
function 알림(글) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = 글; t.classList.add('on'); clearTimeout(t._타이머); t._타이머 = setTimeout(() => t.classList.remove('on'), 2600);
}

// 실제 홈페이지면 예시 안내 글을 숨긴다
if (!설정.시안) document.documentElement.classList.add('real');

// 로고: 상호 첫 낱말은 굵게, 나머지는 가늘게
document.querySelectorAll('.logo').forEach(l => {
  const [앞, ...뒤] = 설정.상호.split(' '); l.textContent = 앞;
  if (뒤.length) { const s = document.createElement('span'); s.textContent = 뒤.join(' '); l.append(s); }
});

function 글칸(태그, 이름, 글) { const el = document.createElement(태그); if (이름) el.className = 이름; if (글 != null) el.textContent = 글; return el; }

// 설정 값을 화면에 채운다. 사장님이 고친 값이 오면(fix.js) 다시 부른다.
function 정보채우기() {
  // 카톡·전화·문자 단추: 값이 있으면 바로 연결, 없으면 시안은 안내를 띄우고 실제 홈페이지는 숨긴다
  document.querySelectorAll('[data-go]').forEach(a => {
    const 종류 = a.dataset.go;
    const 문자 = (설정.문자번호 || 설정.전화 || '').replace(/[^\d]/g, '');
    const 주소 = 종류 === '전화' ? (설정.전화 && 'tel:' + 설정.전화.replace(/[^\d+]/g, '')) : 종류 === '문자' ? (/^01\d{8,9}$/.test(문자) && 'sms:' + 문자) : (/^https?:\/\//.test(설정.카톡) && 설정.카톡);
    a.onclick = null; a.removeAttribute('target'); a.href = 주소 || '#'; a.hidden = !주소 && !설정.시안;
    if (주소) {
      if (종류 === '카톡') { a.target = '_blank'; a.rel = 'noopener'; }
      // 문자는 폰에서만 열린다. PC에서는 번호를 알려 준다
      else if (종류 === '문자' && !matchMedia('(pointer:coarse)').matches) a.onclick = e => { e.preventDefault(); 알림('문자는 폰에서 보내실 수 있어요. ' + (설정.문자번호 || 설정.전화)); };
    }
    else a.onclick = e => { e.preventDefault(); 알림('시안이라 비어 있어요. 실제 홈페이지에서는 사장님 ' + ({전화: '전화번호', 문자: '문자'}[종류] || '카카오톡 채널') + '로 바로 이어집니다.'); };
  });

  // [data-set] 자리: 값이 있으면 넣고, 실제 홈페이지인데 비었으면 그 줄을 숨긴다
  document.querySelectorAll('[data-set]').forEach(el => {
    if (el._처음 == null) el._처음 = el.textContent;
    const v = 설정[el.dataset.set];
    el.textContent = v || el._처음;
    const 줄 = el.dataset.hide && el.closest(el.dataset.hide);
    if (줄 && !설정.시안) 줄.hidden = [줄, ...줄.querySelectorAll('[data-set]')].some(x => x.dataset.set && x.closest(x.dataset.hide || '_') === 줄 && !설정[x.dataset.set]);
  });

  // 인스타그램·바로 예약 링크: 없으면 시안은 안내, 실제 홈페이지는 숨긴다
  [['[data-ig]', 설정.인스타, '사장님 인스타그램으로'], ['[data-book]', 설정.예약링크, '네이버 예약 같은 사장님 예약 쪽으로']].forEach(([찾기, 값, 말]) => document.querySelectorAll(찾기).forEach(a => {
    const 주소 = /^https?:\/\//.test(값) && 값;
    a.onclick = null; a.removeAttribute('target'); a.href = 주소 || '#'; a.hidden = !주소 && !설정.시안;
    if (주소) { a.target = '_blank'; a.rel = 'noopener'; }
    else a.onclick = e => { e.preventDefault(); 알림('시안이라 비어 있어요. 실제 홈페이지에서는 ' + 말 + ' 이어집니다.'); };
  }));

  // 맨 위 알림 띠와 전화 받는 시간
  document.querySelectorAll('.topbar').forEach(b => { b.hidden = !설정.알림띠; const t = b.querySelector('span'); if (t) t.textContent = 설정.알림띠; });
  document.documentElement.classList.toggle('has-bar', !!설정.알림띠);
  document.querySelectorAll('.foot-hours').forEach(x => { x.textContent = 설정.상담시간 ? '전화 받는 시간 ' + 설정.상담시간 : ''; x.hidden = !설정.상담시간; });

  // 오시는 길 지도: 주소가 있으면 구글 지도(열쇠 필요 없음)와 네이버·카카오 지도 단추
  const 칸 = document.getElementById('mapbox'), 주소 = 설정.주소 || '';
  if (칸 && 칸._주소 !== 주소) {
    if (칸._주소 == null) 칸._처음 = [...칸.childNodes];
    칸._주소 = 주소;
    document.querySelectorAll('#mapbtns .to-map').forEach(a => a.remove());
    칸.replaceChildren(...(주소 ? [] : 칸._처음));
    if (주소) {
      const q = encodeURIComponent(주소), f = document.createElement('iframe');
      f.title = 설정.상호 + ' 위치 지도'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
      f.src = 'https://maps.google.com/maps?q=' + q + '&z=14&output=embed'; 칸.append(f);
      [['네이버 지도', 'https://map.naver.com/p/search/' + q], ['카카오맵', 'https://map.kakao.com/link/search/' + q]].forEach(([이름, 길]) => {
        const a = document.createElement('a'); a.className = 'btn line to-map'; a.textContent = 이름 + ' →'; a.href = 길; a.target = '_blank'; a.rel = 'noopener'; document.getElementById('mapbtns')?.append(a);
      });
    }
  }
}
정보채우기();

// 위 메뉴: 폰에서 열고 닫기, 내려가면 바탕이 생김
{
  const hd = document.getElementById('top');
  if (hd) {
    hd.querySelector('.menu-btn')?.addEventListener('click', () => { const 열림 = hd.classList.toggle('open'); hd.querySelector('.menu-btn').setAttribute('aria-expanded', 열림); });
    hd.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => hd.classList.remove('open')));
    const 맞추기 = () => hd.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', 맞추기, {passive: true}); 맞추기();
  }
}

// 갤러리 아래 메뉴의 '영상': 영상이 있을 때만 보인다(객실.js 의 영상)
document.querySelectorAll('[data-vid]').forEach(a => { a.hidden = !(typeof 영상 !== 'undefined' && 영상.some(x => x.파일)); });
// 후기 칸은 지금 숨김(12-25): 문의 쪽 같은 딸린 쪽 메뉴에서도 뺀다. 다시 켜려면 이 줄을 지운다
if (!document.getElementById('reviews')) document.querySelectorAll('a[href$="#reviews"]').forEach(a => a.style.display = 'none');
