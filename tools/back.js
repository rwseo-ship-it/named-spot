// 도구마다 '통합 툴박스' 버튼을 단다. 저장소 tools/back.js로 그대로 올라가는 공개 파일이라 내부 정보를 넣지 않는다.
// 통합 페이지 탭의 이름이 'toolbox'라서, 그 탭이 열려 있으면 거기로 옮겨 가고(비밀번호를 다시 묻지 않음) 닫혔으면 새로 연다.
(()=>{
const T='/named-spot/tools/',path=location.pathname,open_=/\/city-flow-map\//.test(path);
// CITY FLOW MAP은 누구나 보는 사이트라, 통합 페이지에서 들어온 탭에서만 보인다.
let from=false;
try{from=sessionStorage.getItem('toolbox')=='1'||new URL(document.referrer||'about:blank').pathname==T&&new URL(document.referrer).origin==location.origin||opener?.name=='toolbox'}catch{}
if(open_&&!from)return;
if(from)try{sessionStorage.setItem('toolbox','1')}catch{}
const css=`.tbx{display:inline-flex;align-items:center;justify-content:center;gap:7px;flex:none;box-sizing:border-box;min-height:36px;padding:0 12px;border-radius:10px;border:1px solid rgba(230,238,236,.2);background:#14252A;color:#E6EEEC;font:600 14px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;letter-spacing:0;white-space:nowrap;text-decoration:none;cursor:pointer}
.tbx:hover{background:#1D343A}.tbx:focus-visible{outline:2px solid #fff;outline-offset:2px}.tbx svg{width:14px;height:14px;fill:currentColor;flex:none}.tbx[hidden]{display:none}
.tbx.float{position:fixed;z-index:4;left:var(--tbx,12px);top:calc(12px + env(safe-area-inset-top,0px))}.tbx.film{position:fixed;z-index:2147483000;left:14px;top:calc(14px + env(safe-area-inset-top,0px));background:rgba(20,37,42,.88)}
#rail>.tbx{align-self:flex-start;margin:12px 0 -6px 18px}
@media(max-width:760px){.tbx{min-height:44px}
.hd .tbx,header.top .tbx,.mtop .tbx{flex-direction:column;gap:4px;padding:0 6px;border-color:transparent;background:none;font-size:12px}.hd .tbx i,header.top .tbx i,.mtop .tbx i{display:none}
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
 else if(q('#rail')){const a=make('');put=()=>{const m=innerWidth<=760&&q('#mtop'),h=m&&m.querySelector('.helpb');if(m?a.parentNode!=m:a.parentNode?.id!='rail')h?h.before(a):m?m.append(a):q('#rail').prepend(a)};put()}
 // 소개 영상이 화면을 덮는 동안에는 왼쪽 위에 따로 띄운다.
 const f=make('film');f.hidden=true;document.documentElement.append(f); // 영상이 body 바로 아래를 통째로 감추는 도구가 있어서 바깥에 둔다
 setInterval(()=>{put?.();const on=[...document.querySelectorAll('#film,#cin,#brc,.slf')].some(e=>e.getClientRects().length&&getComputedStyle(e).visibility!='hidden');if(f.hidden==on)f.hidden=!on},300);
}
document.readyState=='loading'?addEventListener('DOMContentLoaded',start):start();
})();
