(()=>{
const FILM='season.mp4?v=00efba29f3',POSTER='season.webp?v=00efba29f3',lock=document.getElementById('lock'),OFF='season-off',day=()=>new Date().toLocaleDateString('sv');
document.head.insertAdjacentHTML('beforeend',`<style>
.sea,.sea *{box-sizing:border-box}.again{align-self:flex-start;display:inline-flex;align-items:center;gap:9px;margin-top:14px;padding:10px 0;min-height:44px;border:0;background:none;color:var(--ink,#fff);font:560 15px/1.3 inherit;font-family:inherit;cursor:pointer}.again svg{width:13px;height:13px;fill:#FF6A3C}.again:hover{text-decoration:underline;text-underline-offset:4px}
.sea{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:rgba(6,12,13,.78);color:#fff;opacity:0;transition:opacity .3s}.sea.on{opacity:1}
.sea>div{width:min(1160px,calc(100vw - 64px),calc((100dvh - 148px)*16/9));background:#05090A;box-shadow:0 30px 80px rgba(0,0,0,.55);outline:0}
.sea .v{position:relative;aspect-ratio:16/9;background:#000;overflow:hidden}.sea video,.sea img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}
.sea button{width:auto;margin:0;border-radius:0;min-width:44px;min-height:44px;padding:0 14px;border:0;background:none;color:#fff;font:560 14.5px/1.2 "Pretendard Variable",Pretendard,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.sea button:hover{background:#18272A}.sea button:focus-visible{outline:2px solid #fff;outline-offset:-2px}
.sea .big{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;min-height:50px;padding:0 22px;background:#FF6A3C;color:#1A0A05;font-size:16px;font-weight:680}.sea .big:hover{background:#FF7F57}.sea svg{width:20px;height:20px;fill:currentColor;display:block}
.sea .bar,.sea .ft{display:flex;align-items:center;gap:4px;padding:0 6px}.sea .bar button{padding:0 12px}
.sea .bar input{flex:1;min-width:40px;height:44px;margin:0 6px;width:auto;min-height:0;padding:0;border:0;border-radius:0;appearance:none;-webkit-appearance:none;cursor:pointer;--p:0%}.sea .bar input[type=range]{background:none!important;border:0!important}
.sea input::-webkit-slider-runnable-track{height:3px;background:linear-gradient(90deg,#FF6A3C var(--p),#2B4147 0)}.sea input::-moz-range-track{height:3px;background:linear-gradient(90deg,#FF6A3C var(--p),#2B4147 0)}
.sea input::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;margin-top:-5px;border-radius:50%;background:#FF6A3C}.sea input::-moz-range-thumb{width:13px;height:13px;border:0;border-radius:50%;background:#FF6A3C}.sea input:focus-visible{outline:2px solid #fff}
.sea time{font-size:13.5px;color:#A9BAB8;font-variant-numeric:tabular-nums;padding:0 6px;white-space:nowrap}
.sea .ft{justify-content:space-between;border-top:1px solid #16262A}.sea .ft button:first-child{color:#C9D6D3}.sea [hidden]{display:none!important}
@media(max-width:760px){.sea>div{width:100vw}.sea .big{bottom:14px;min-height:46px;padding:0 18px;font-size:15px}.sea .bar input{margin:0 2px}}
@media(max-height:520px) and (orientation:landscape){.sea>div{width:min(100vw,calc((100dvh - 92px)*16/9))}}
</style>`);
const I={play:'<path d="M7 4v16l13-8z"/>',stop:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',on:'<path d="M3 9v6h4l5 5V4L7 9zM15 8.2v7.6a4.3 4.3 0 0 0 0-7.6zM15 3.6v2.1a6.6 6.6 0 0 1 0 12.6v2.1a8.6 8.6 0 0 0 0-16.8z"/>',off:'<path d="M3 9v6h4l5 5V4L7 9zM21.5 9.4 20.1 8l-2.6 2.6L14.9 8l-1.4 1.4 2.6 2.6-2.6 2.6 1.4 1.4 2.6-2.6 2.6 2.6 1.4-1.4-2.6-2.6z"/>',full:'<path d="M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z"/>'},svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`,mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
let up=false;
function open(sound){
 if(up)return;up=true;const e=document.createElement('section'),q=s=>e.querySelector(s),from=document.activeElement;e.className='sea';
 e.innerHTML=`<div role="dialog" aria-modal="true" aria-label="전체 소개 영상" tabindex="-1"><div class="v"><video playsinline preload="auto"></video><img alt=""><button type="button" class="big"></button></div><div class="bar"><button type="button" class="pp"></button><input type="range" min="0" max="152" step="0.1" value="0" aria-label="영상 위치"><time></time><button type="button" class="mu"></button><button type="button" class="fs" aria-label="크게 보기">${svg('full')}</button></div><div class="ft"><button type="button" class="no">오늘 하루 안 보기</button><button type="button" class="x">닫기</button></div></div>`;
 const v=q('video'),big=q('.big'),bar=q('input'),box=q('div');q('img').src=POSTER;v.muted=!sound;
 const label=(k,t)=>{big.innerHTML=svg(k)+'<span></span>';big.lastChild.textContent=t;big.hidden=false};
 let act=null,ready=false;
 function draw(){
  const T=v.duration||152,p=v.paused;q('.pp').innerHTML=svg(p?'play':'stop');q('.pp').setAttribute('aria-label',p?'재생':'멈춤');q('.mu').innerHTML=svg(v.muted?'off':'on');q('.mu').setAttribute('aria-label',v.muted?'소리 켜기':'소리 끄기');
  q('time').textContent=mm(v.currentTime)+' / '+mm(T);bar.max=T;bar.value=v.currentTime;bar.style.setProperty('--p',v.currentTime/T*100+'%');bar.setAttribute('aria-valuetext',mm(v.currentTime));
  if(!ready)return;const s=v.ended?'end':v.muted&&!p&&v.currentTime<12?'mute':p&&v.currentTime<.1?'start':'';if(s===act)return;act=s;s?label(s=='mute'?'on':'play',{end:'다시 보기',mute:'소리 켜기',start:'영상 보기'}[s]):big.hidden=true;
 }
 const play=()=>v.play().catch(()=>{if(!v.muted){v.muted=true;return v.play().catch(()=>{})}}).then(draw);
 big.onclick=()=>{if(!ready)return load();if(act=='mute'){v.muted=false;if(v.currentTime<15)v.currentTime=0;v.play().catch(()=>{})}else{v.muted=false;if(v.ended)v.currentTime=0;play()}draw();q('.pp').focus({preventScroll:true})};
 q('.pp').onclick=v.onclick=()=>{if(ready)v.paused?play():v.pause()};q('.mu').onclick=()=>{v.muted=!v.muted;draw()};bar.oninput=()=>{v.currentTime=+bar.value;draw()};
 q('.fs').onclick=()=>{const f=q('.v');document.fullscreenElement?document.exitFullscreen():f.requestFullscreen?f.requestFullscreen().catch(()=>{}):v.webkitEnterFullscreen?.()};
 for(const n of['play','pause','timeupdate','ended','volumechange','loadedmetadata','seeked'])v.addEventListener(n,draw);
 v.addEventListener('playing',()=>q('img').hidden=true,{once:true});
 const key=k=>{if(k.key=='Escape'&&!document.fullscreenElement){k.preventDefault();k.stopImmediatePropagation();shut()}else if(k.key==' '&&!k.target.closest?.('button')){k.preventDefault();q('.pp').click()}else if(k.key=='Tab'){const L=[...e.querySelectorAll('button,input')].filter(b=>!b.hidden),a=document.activeElement;if(k.shiftKey?a==L[0]||a==box:a==L.at(-1)){k.preventDefault();L.at(k.shiftKey?-1:0).focus()}}};
 function shut(){if(!up)return;up=false;removeEventListener('keydown',key,true);v.pause();v.removeAttribute('src');v.load();for(const n of rest)n.inert=false;document.body.style.overflow='';e.classList.remove('on');setTimeout(()=>e.remove(),300);(from&&from!=document.body?from:lock?lock.querySelector('input'):again)?.focus({preventScroll:true})}
 q('.x').onclick=shut;q('.no').onclick=()=>{try{localStorage.setItem(OFF,day())}catch{}shut()};e.onclick=k=>{if(k.target==e)shut()};
 const rest=[...document.body.children].filter(n=>!n.inert&&!/^(SCRIPT|STYLE)$/.test(n.tagName));for(const n of rest)n.inert=true;document.body.style.overflow='hidden';addEventListener('keydown',key,true);document.body.append(e);box.focus({preventScroll:true});requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('on')));draw();
 const load=()=>{ready=true;act=null;v.src=FILM;if(!sound&&matchMedia('(prefers-reduced-motion:reduce)').matches)draw();else play()};
 v.addEventListener('error',()=>{if(!up||!v.getAttribute('src'))return;ready=false;act=null;q('img').hidden=false;label('play','받지 못했어요. 다시 받기')});
 big.hidden=true;load();
}
let again;
if(lock){
 let off;try{off=localStorage.getItem(OFF)==day()}catch{}
 if(!off&&document.getElementById('a').hidden&&!/^\?film/.test(location.search)&&(location.hash.length<2||/^#(home|b\d+)$/.test(location.hash)))open(false);
}else{again=document.createElement('button');again.type='button';again.className='again';again.innerHTML=svg('play')+'전체 소개 영상';again.onclick=()=>open(true);document.querySelector('.id').append(again)}
})();
