// 손님이 고른 날짜·박·인원을 이 창이 열려 있는 동안 기억한다. 첫 화면·객실 자세히·예약 문의가 같이 쓴다.
const 고름이름 = '펜션고름:' + new URL('.', location.href).pathname;
function 고름읽기() {
  let g = {}; try { g = JSON.parse(sessionStorage.getItem(고름이름)) || {}; } catch {}
  const d = 날읽기(g.입실), 오늘 = new Date(); 오늘.setHours(0, 0, 0, 0);
  return {입실: d && d >= 오늘 ? g.입실 : '', 박: Math.min(5, Math.max(1, g.박 | 0)), 인원: Math.max(0, g.인원 | 0) || 2};
}
function 고름쓰기(폼) {
  try { sessionStorage.setItem(고름이름, JSON.stringify({입실: 폼.입실.value, 박: +폼.박.value, 인원: +폼.인원.value})); } catch {}
}
function 고름지우기() { try { sessionStorage.removeItem(고름이름); } catch {} }
// 날짜 칸은 오늘부터, 인원 칸은 가장 큰 객실의 최대 인원까지
function 고름채우기(폼) {
  const g = 고름읽기(), 가장 = Math.max(2, ...객실.map(x => 값수(x.최대) || 값수(x.기준)));
  폼.입실.min = 날글(new Date()); 폼.입실.value = g.입실; 폼.박.value = g.박;
  폼.인원.textContent = ''; for (let n = 1; n <= 가장; n++) 폼.인원.add(new Option(n + '명', n));
  폼.인원.value = Math.min(g.인원, 가장);
}
// 사진 크게 보기: 객실 자세히와 갤러리가 같이 쓴다. 글들이 있으면 사진마다 아래에 그 글이 보인다
function 크게(사진, 처음, 이름, 글들) {
  let i = 처음; const 판 = 만들기('div', 'zoom'), img = document.createElement('img'), 글 = 만들기('p', 'z-c');
  const 단추 = (꼴, 글자, 말, 일) => { const b = 만들기('button', 꼴, 글자); b.type = 'button'; b.setAttribute('aria-label', 말); b.addEventListener('click', e => { e.stopPropagation(); 일(); }); return b; };
  const 보기 = () => { img.src = 사진[i]; img.alt = (글들 && 글들[i]) || 이름 + ' 사진 ' + (i + 1); 글.textContent = (글들 && 글들[i] ? 글들[i] + '  ·  ' : '') + (i + 1) + ' / ' + 사진.length; };
  const 닫기 = () => { 판.remove(); removeEventListener('keydown', 키); }, 옮기기 = n => { i = (i + n + 사진.length) % 사진.length; 보기(); };
  const 키 = e => { if (e.key === 'Escape') 닫기(); if (e.key === 'ArrowLeft') 옮기기(-1); if (e.key === 'ArrowRight') 옮기기(1); };
  판.setAttribute('role', 'dialog'); 판.setAttribute('aria-label', 이름 + ' 사진'); 판.addEventListener('click', 닫기); addEventListener('keydown', 키);
  판.append(img, 글, 단추('z-x', '×', '닫기', 닫기)); if (사진.length > 1) 판.append(단추('z-p', '‹', '앞 사진', () => 옮기기(-1)), 단추('z-n', '›', '다음 사진', () => 옮기기(1)));
  보기(); document.body.append(판); 판.querySelector('.z-x').focus();
}
