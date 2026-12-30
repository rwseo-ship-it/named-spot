// 잠긴 소개 영상을 조금씩 받아 바로 푸는 일꾼(12/30 락원 "화질은 그대로 유지한 채로 더 라이트하게").
// 전에는 영상 한 편(11~32MB)을 통째로 받아 푼 뒤에야 첫 장면이 나왔다. 이제는 재생기가 달라는 만큼(한 번에 512KB)만 받아 푼다.
// 영상 파일(.bin)은 그대로다. AES-GCM은 속이 AES-CTR이라 가운데 토막만 따로 풀 수 있다(첫 블록 번호는 2).
// 잠그지 않는 공개 파일이다. 열쇠는 비밀번호로 연 화면이 그때그때 건네고, 여기에는 적지도 저장하지도 않는다.
// '~film/이름' 주소만 맡고 나머지 요청은 건드리지 않는다. 못 쓰는 브라우저에서는 keep.js가 예전처럼 통째로 받는다.
const PART=524288,WK=/AppleWebKit/.test(navigator.userAgent)&&!/Chrome\//.test(navigator.userAgent),keys=new Map(),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),nap=ms=>new Promise(f=>setTimeout(f,ms));
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
async function learn(id,V){const k={bin:V.bin,v:V.v,n:V.n,iv:b64(V.iv),key:await crypto.subtle.importKey('raw',b64(V.k),'AES-CTR',false,['decrypt'])};keys.set(id,k);return k}
addEventListener('message',e=>{const d=e.data;if(d?.film)e.waitUntil(learn(d.film,d.V).then(()=>e.ports[0]?.postMessage(1),()=>e.ports[0]?.postMessage(0)))});
// 브라우저가 쉬던 일꾼을 껐다 켜면 열쇠를 잊는다. 영상을 튼 화면에 다시 묻는다
function ask(c,id){return new Promise(f=>{const m=new MessageChannel(),t=setTimeout(f,3000);m.port1.onmessage=e=>{clearTimeout(t);f(e.data)};c.postMessage({need:id},[m.port2])})}
async function find(id,cid){
 if(keys.has(id))return keys.get(id);
 const one=cid&&await clients.get(cid);for(const c of one?[one]:await clients.matchAll({type:'window'})){const V=await ask(c,id);if(V)return learn(id,V)}
}
// a부터 b까지(b 포함) 받아 푼다. 잠깐 끊기면 세 번까지 다시 받는다
async function part(K,a,b){
 const s=a-a%16;let last;
 for(let i=0;i<4;i++){
  if(i)await nap(400*2**i);
  try{
   const r=await fetch(K.bin+'?v='+K.v,{headers:{range:`bytes=${s}-${b}`}});
   if(r.status!=206){r.body?.cancel();const x=Error('range');x.stop=r.status<500;throw x}
   if(!r.headers.get('content-range')?.endsWith('/'+K.n)){const x=Error('old');x.stop=true;throw x}
   const buf=await r.arrayBuffer();if(buf.byteLength!=b-s+1)throw Error('short');
   const c=new Uint8Array(16);c.set(K.iv);new DataView(c.buffer).setUint32(12,2+s/16);
   return new Uint8Array(await crypto.subtle.decrypt({name:'AES-CTR',counter:c,length:32},K.key,buf)).subarray(a-s);
  }catch(x){last=x;if(x.stop)break}
 }
 throw last;
}
async function serve(id,q,cid){
 const K=await find(id,cid);if(!K)return new Response(null,{status:404});
 const n=K.n-16,H={'content-type':'video/mp4','accept-ranges':'bytes','cache-control':'no-store'},m=/^bytes=(\d*)-(\d*)$/.exec(q.headers.get('range')||'');
 try{
  const flow=(p,z)=>new ReadableStream({async pull(c){try{const e=Math.min(z,p+PART-1);c.enqueue(await part(K,p,e));p=e+1;if(p>z)c.close()}catch(x){c.error(x)}}},{highWaterMark:0});
  if(!m)return new Response(flow(0,n-1),{headers:{...H,'content-length':n}});
  const a=m[1]?+m[1]:Math.max(0,n-m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(a>z)return new Response(null,{status:416,headers:{'content-range':`bytes */${n}`}});
  // 사파리는 달라고 한 만큼을 다 줘야 하는 때가 있어서, 끊지 않고 조금씩 이어서 준다
  if(WK&&z-a>=PART)return new Response(flow(a,z),{status:206,headers:{...H,'content-range':`bytes ${a}-${z}/${n}`,'content-length':z-a+1}});
  const b=Math.min(z,a+PART-1),d=await part(K,a,b);
  return new Response(d,{status:206,headers:{...H,'content-range':`bytes ${a}-${b}/${n}`,'content-length':b-a+1}});
 }catch(x){return new Response(null,{status:x.message=='old'?409:502})}
}
addEventListener('fetch',e=>{const u=new URL(e.request.url),m=u.origin==location.origin&&/\/~film\/(\w+)$/.exec(u.pathname);if(m)e.respondWith(serve(m[1],e.request,e.clientId))});
