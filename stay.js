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
