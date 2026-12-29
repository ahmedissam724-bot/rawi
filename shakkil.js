// التشكيل التلقائي داخل المتصفح، بنموذجين يكمّل أحدهما الآخر:
// libtashkeel (MIT) للمدود، وarabic-diacritizer (MIT) لباقي الحروف. ما كتبه الإنسان من تشكيل لا يتغير
(function(root){
const ids=(a,s)=>new Map(a.map((c,i)=>[c,i+s]));
const A=new Map([['_',0],...ids([' ','#','!','"','(',')','-','.','/',':','[',']','«','»','،','؛','؟',...'ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىي'],1)]);
const AO=['','','ً','ٌ','ٍ','َ','ُ','ِ','ًّ','ٌّ','ٍّ','َّ','ُّ','ِّ','ْ'];
const B=new Map([...ids([' ','!','"','(',')',',','-','.','/',':',';','[',']','«','»','،','؛','؟',...'ءآأؤإئابةتثجحخدذرزسشصضطظعغ'],2),...ids([...'فقكلمنهوىي'],52)]);
const BO=['','ً','ٌ','ٍ','َ','ُ','ِ','ًّ','ٌّ','ٍّ','َّ','ُّ','ِّ','ْ'],key=s=>[...s].sort().join('');
const HA=new Map(AO.map((k,i)=>[key(k),i]));HA.set('',1);HA.set('ّ',15);const HB=new Map(BO.map((k,i)=>[key(k),i]));
const isD=c=>c>='\u064B'&&c<='\u0652',isL=c=>c>='ء'&&c<='ي'&&c!=='ـ';
async function part(ort,s,text){
 const cs=[],own=[];for(const c of text)if(isD(c)){if(own.length)own[own.length-1]+=c}else{cs.push(c);own.push('')}
 if(!cs.some(isL))return text;
 const n=cs.length,t=(a,d)=>new ort.Tensor('int64',BigInt64Array.from(a,BigInt),d),ka=c=>/[0-9٠-٩]/.test(c)?2:A.get(c===','?'،':c==='?'?'؟':c==='…'?'.':c)??1;
 const kb=cs.map(c=>B.get(c==='?'?'؟':c)??1);
 const r=await s.madd.run({char_inputs:t(cs.map(ka),[1,n]),diac_inputs:t(own.map(o=>HA.get(key(o))??1),[1,n]),input_lengths:t([n],[1])}),a=r[s.madd.outputNames[0]].data;
 const q=(await s.kalima.run({input_chars:t(kb,[1,n]),input_hints:t(own.map(o=>HB.get(key(o))??0),[1,n])})).output.data,W=q.length/n;
 const d=cs.map((c,i)=>{if(!isL(c))return own[i];const m=AO[Number(a[i])]||'';let x;
  if('اى'.includes(c)||('وي'.includes(c)&&!m))x=m;else{let b=0;for(let k=1;k<14;k++)if(q[i*W+k]>q[i*W+b])b=k;x=BO[b]}
  if(!own[i])return x;return key(own[i])==='ّ'?'ّ'+x.replace(/[ّْ]/g,''):own[i]});
 for(let i=0;i<n;i++){if(own[i])continue;
  if(d[i]===''&&cs[i+1]==='ا'&&isL(cs[i])&&cs[i]!=='ا'&&isL(cs[i-1]||' ')===false)d[i]='َ';
  if(cs[i]==='ل'&&d[i]==='ْ'&&cs[i-1]==='ا'&&(d[i+1]||'').includes('ّ'))d[i]=''}
 return cs.map((c,i)=>c+d[i]).join('')}
async function shakkil(ort,s,text){const p=text.normalize('NFC').split(/((?<=[.!?؟…])\s+|\n+)/);for(let i=0;i<p.length;i+=2)if(p[i])p[i]=await part(ort,s,p[i]);return p.join('')}
if(typeof module!=='undefined'&&module.exports)module.exports=shakkil;else root.Shakkil=shakkil})(globalThis);
