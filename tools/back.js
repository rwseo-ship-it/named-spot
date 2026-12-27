// 도구마다 '통합 툴박스' 버튼을 단다. 저장소 tools/back.js로 그대로 올라가는 공개 파일이라 내부 정보를 넣지 않는다.
// 통합 페이지 탭의 이름이 'toolbox'라서, 그 탭이 열려 있으면 거기로 옮겨 가고(비밀번호를 다시 묻지 않음) 닫혔으면 새로 연다.
(()=>{
const T='/named-spot/tools/',path=location.pathname;
const css=`.tbx{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:none;box-sizing:border-box;min-height:36px;padding:0 12px;border-radius:10px;border:1px solid rgba(230,238,236,.2);background:#14252A;color:#E6EEEC;font:600 14px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;letter-spacing:0;white-space:nowrap;text-decoration:none;cursor:pointer}
.tbx:hover{background:#1D343A}.tbx:focus-visible{outline:2px solid #fff;outline-offset:2px}.tbx svg{width:14px;height:14px;fill:currentColor;flex:none}.tbx[hidden]{display:none}
.tbx.float{position:fixed;z-index:4;left:var(--tbx,12px);top:calc(12px + env(safe-area-inset-top,0px))}.tbx.film{position:fixed;z-index:2147483000;left:14px;top:calc(14px + env(safe-area-inset-top,0px));background:rgba(20,37,42,.88)}
#rail>.tbx{align-self:flex-start;margin:12px 0 -6px 18px}
#rail .brand:has(.tbx){gap:9px}#rail .brand .tbx{margin-left:auto;min-height:30px;padding:0 9px;border-radius:9px;background:none;color:inherit;opacity:.85;font-size:12.5px}#rail .brand .tbx svg{display:none}#rail .brand .tbx:hover{background:rgba(230,238,236,.08);opacity:1}#rail .brand .tbx i{display:none}#rail .brand .tbx+.helpb{margin-left:-3px}
@media(max-width:760px){.tbx{min-height:44px}
.hd .tbx,header.top .tbx,.mtop .tbx{flex-direction:column;gap:4px;padding:0 6px;border-color:transparent;background:none;font-size:12px}#rail .search:has(+.tbx){margin-right:72px}#rail .search+.tbx{align-self:flex-end;flex-direction:column;gap:4px;width:48px;margin:-44px 16px 0 0;padding:0;border:0;background:none;font-size:12px}#rail .search+.tbx i{display:none}
.hd .tbx i,header.top .tbx i,.mtop .tbx i{display:none}
.hd p{display:none}.hd nav{margin-left:auto}.hd nav button{white-space:nowrap}}
@media(max-width:389px){header.top .tools .btn{padding:0 5px}.hd nav button{padding:0 7px}}`;
const make=c=>{const a=document.createElement('a');a.className='tbx '+c;a.href=T+'#home';a.target='toolbox';a.setAttribute('aria-label','통합 툴박스로 가기');
 a.innerHTML='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1h5v5H1zM8 1h5v5H8zM1 8h5v5H1zM8 8h5v5H8z"/></svg><span><i style="font-style:normal">통합 </i>툴박스</span>';
 a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;const w=window.open(a.href,'toolbox');if(w){e.preventDefault();w.focus()}});return a};
function start(){
 const s=document.createElement('style');s.textContent=css;document.head.append(s);
 const q=x=>document.querySelector(x);let put;
 if(/\/bid-map-v2\//.test(path)){const a=make('float');document.body.append(a);put=()=>{const r=q('#lp')?.getBoundingClientRect();a.style.setProperty('--tbx',r&&innerWidth>760?r.right+12+'px':'12px')};put()}
 else if(/\/brand-map\//.test(path))q('.hd nav')?.prepend(make(''));
 else if(/\/bound\//.test(path))q('header.top .tools')?.prepend(make(''));
 else if(q('#rail')){ // CITY FLOW MAP(서울·전국·소개). 넓은 화면은 왼쪽 창 제목 줄, 폰은 위쪽 막대나 찾기 칸 옆
  const a=make(''),r=q('#rail');
  put=()=>{const m=innerWidth<=760,t=m&&q('#mtop'),c=m&&!t&&r.querySelector('.search'),h=(t||r).querySelector('.helpb');
   if(c){if(a.previousSibling!=c)c.after(a);return}
   const w=h&&(t||r.clientWidth>=370||!r.clientWidth);
   if(w?a.nextSibling!=h:t?a.parentNode!=t:a.parentNode!=r)w?h.before(a):t?t.append(a):r.prepend(a)};put()}
 // 소개 영상이 화면을 덮는 동안에는 왼쪽 위에 따로 띄운다.
 const f=make('film');f.hidden=true;document.documentElement.append(f); // 영상이 body 바로 아래를 통째로 감추는 도구가 있어서 바깥에 둔다
 setInterval(()=>{put?.();const on=[...document.querySelectorAll('#film,#cin,#brc,.slf')].some(e=>e.getClientRects().length&&getComputedStyle(e).visibility!='hidden');if(f.hidden==on)f.hidden=!on},300);
}
document.readyState=='loading'?addEventListener('DOMContentLoaded',start):start();
})();
