// القراءة: نص عربي مشكّل ← حروف صوتية ← صوت. منقول من الواجهة العربية لـ tiny-voca-arabic v2.1 (Apache-2.0) إلى جافاسكربت
(function(root){
const FA='َ',DA='ُ',KA='ِ',SU='ْ',SH='ّ',FT='ً',DT='ٌ',KT='ٍ',DG='ٰ';
const MARKS=new Set([FA,DA,KA,SU,SH,FT,DT,KT,DG]),SHORT={[FA]:'a',[DA]:'u',[KA]:'i'},TAN={[FT]:'a',[DT]:'u',[KT]:'i'};
const CONS={'ء':'ʔ','أ':'ʔ','إ':'ʔ','ؤ':'ʔ','ئ':'ʔ','ب':'b','ت':'t','ث':'θ','ج':'dʒ','ح':'ħ','خ':'x','د':'d','ذ':'ð','ر':'r','ز':'z','س':'s','ش':'ʃ','ص':'sˤ','ض':'dˤ','ط':'tˤ','ظ':'ðˤ','ع':'ʕ','غ':'ɣ','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'j','ة':'t'};
const SUN=new Set('تثدذرزسشصضطظلن'),EMPH=new Set(['sˤ','dˤ','tˤ','ðˤ','q','lˤ']),BACK=new Set(['x','ɣ','r']);
const VOW=new Set(['a','i','u','aː','iː','uː','ɑ','ɑː']),LONG=new Set(['aː','iː','uː','ɑː']);
const LEX={'هذا':'haːðaː','هذه':'haːðihi','هذان':'haːðaːni','هذين':'haːðajni','هؤلاء':'haːʔulaːʔi','ذلك':'ðaːlika','ذلكم':'ðaːlikum','تلك':'tilka','لكن':'laːkin','لكنه':'laːkinnahu','لكنها':'laːkinnahaː','لكنني':'laːkinnaniː','لكني':'laːkinniː','أولئك':'ʔulaːʔika','هكذا':'haːkaðaː','الله':'ʔallˤaːh','والله':'wallˤaːhi','بالله':'billaːhi','لله':'lillaːhi','الرحمن':'ʔarraħmaːn','إله':'ʔilaːh','طه':'tˤaːhaː','داود':'daːwuːd','عمرو':'ʕamr','مئة':'miʔa','مائة':'miʔa'};
const MAWSUL={'الذي':'ʔallaðiː','التي':'ʔallatiː','الذين':'ʔallaðiːna'};
// لفظ الجلالة ونحوه: حركة الآخر كما كتبها المستخدم، وساكن عند الوقف
const JALALA={'الله':'','والله':'i','بالله':'i','فالله':'u','تالله':'i','لله':'i','ولله':'i','الرحمن':'','إله':''};
LEX['فالله']='fallˤaːhu';LEX['تالله']='tallaːhi';LEX['ولله']='walillaːhi';LEX['فلله']='falillaːhi';JALALA['فلله']='i';LEX['اللهم']='ʔallˤaːhumma';
const strip=s=>[...s].filter(c=>!MARKS.has(c)).join(''),pick=(m,o)=>[...m].find(x=>o[x]);
function letters(w){const o=[];for(const ch of w)if(MARKS.has(ch)&&o.length)o[o.length-1][1].add(ch);else if((ch>='ء'&&ch<='ي')||ch==='ٱ')o.push([ch,new Set]);return o}
function wordPhones(word,first,last_){
 const bare=strip(word);
 if(LEX[bare]){let q=LEX[bare].match(/dʒ|sˤ|dˤ|tˤ|ðˤ|lˤ|[a-zʔʕħθðʃɣχ]ː?/g);const al=bare.startsWith('ال');if(al&&!first)q=q.slice(2);if(bare in JALALA){const e=letters(word).at(-1)[1],s=pick(e,SHORT),t=pick(e,TAN),d=JALALA[bare];if(d)q=q.slice(0,-1);if(last_)return[q.map(x=>[x,false]),al];const h=t?TAN[t]:s?SHORT[s]:d;if(h)q=[...q,h];if(t)q=[...q,'n'];return[q.map((x,i)=>[x,i===q.length-1&&!!h]),al]}const opt=!last_&&'aiu'.includes(LEX[bare].slice(-1))&&q.length>1;return[q.map((s,i)=>[s,opt&&i===q.length-1]),al]}
 // الذي، التي، الذين ومعها و/ف/ب/ك
 {const pre='وفبك'.includes(bare[0])&&MAWSUL[bare.slice(1)]?bare[0]:'',k=pre?bare.slice(1):bare;if(MAWSUL[k]){let q=MAWSUL[k].match(/[a-zʔð]ː?/g);if(last_&&k==='الذين')q=q.slice(0,-1);if(pre)q=[CONS[pre],pre==='ب'?'i':'a',...q.slice(2)];else if(!first)q=q.slice(2);return[q.map(x=>[x,false]),!pre]}}
 const L=letters(word),out=[];if(!L.length)return[[],false];let wasl=false,i=0,artl=false;const pro=[],P=(p,o=false)=>out.push([p,o]);
 if(L.length>2&&'وفبك'.includes(L[0][0])&&L[1][0]==='ا'&&L[2][0]==='ل'){pro.push(L[0]);i=1}
 if(i===0&&L.length>2&&L[0][0]==='ل'&&L[1][0]==='ل'&&!L[0][1].has(SU)){P('l');P('i');i=1;artl=true}
 for(const[c,m]of pro){P(CONS[c]);P(SHORT[pick(m,SHORT)]||(c!=='ب'?'a':'i'))}
 if(!artl&&i<L.length-1&&'اٱ'.includes(L[i][0])&&L[i+1][0]==='ل'&&!L[i][1].has(KA)&&!L[i][1].has(DA)){
  const nx=i+2<L.length?L[i+2][0]:'';if(!pro.length){wasl=true;if(first){P('ʔ');P('a')}}
  i++;if(SUN.has(nx)){i++;if(L[i][0]!=='ل')L[i][1].add(SH)}else{P('l');i++}
 }else if(artl){const nx=L.length>2?L[2][0]:'';if(SUN.has(nx)&&nx!=='ل'){i=2;L[2][1].add(SH)}else{P('l');i=2}
 }else if(i===0&&'اٱ'.includes(L[0][0])){wasl=true;if(first){P('ʔ');P(SHORT[pick(L[0][1],SHORT)]||'i')}i=1}
 const n=L.length;
 while(i<n){let[c,m]=L[i];const last=i===n-1,nx=i+1<n?L[i+1]:null,pv=out.length?out[out.length-1][0]:'';const set=p=>{out[out.length-1]=[p,false]};
  if('اٱ'.includes(c)&&i===1&&!pro.length&&'وفبك'.includes(L[0][0])&&i+2<n&&(L[2][1].has(SU)||(L[2][0]==='ت'&&L[2][1].has(SH)))){i++;continue}
  if(c==='ا'){if(pv==='a'||pv==='ɑ')set('aː');else if(last&&n>1&&L[i-1]&&L[i-1][0]==='و');else if(i&&L[i-1][1].has(FT));else P('aː');i++;continue}
  if(c==='آ'){P('ʔ');P('aː');i++;continue}
  if(c==='ى'){if(pv==='a'||pv==='ɑ')set('aː');else if(pv==='i')set('iː');else P('aː');i++;continue}
  if('وي'.includes(c)&&!pick(m,SHORT)&&!pick(m,TAN)&&!m.has(SH)){const v=c==='و'?['u','uː']:['i','iː'];
   if(pv===v[0]){set(v[1]);i++;continue}
   if((pv==='a'||pv==='ɑ')&&m.has(SU)){P(CONS[c]);i++;continue}
   if(!m.size&&!VOW.has(pv)&&!pv){P(v[1]);i++;continue}}
  let cons;if(c==='ة'){if(last_){i++;continue}cons='t'}else cons=CONS[c];
  if(!cons){i++;continue}
  P(cons);
  if('أإ'.includes(c)&&!pick(m,SHORT)&&!pick(m,TAN)&&!m.has(SU)&&nx&&!'اوي'.includes(nx[0]))m=new Set([...m,c==='إ'?KA:FA]);
  if(m.has(SH))P(cons);if(m.has(DG))P('aː');
  const tv=pick(m,TAN),sv=pick(m,SHORT);
  if(tv){const v=TAN[tv];if(last_){if(v==='a'&&c!=='ة')P('aː')}else{P(v,true);P('n',true)}}
  else if(sv&&!(last&&last_))P(SHORT[sv],last);
  i++}
 return[out,wasl]}
function emphasis(s){const o=[...s];o.forEach((p,k)=>{if(p!=='a'&&p!=='aː')return;const a=o[k-1]||'',b=o[k+1]||'';if(EMPH.has(a)||BACK.has(a)||EMPH.has(b))o[k]=p==='a'?'ɑ':'ɑː'});return o}
function stress(p){const v=p.map((x,k)=>VOW.has(x)?k:-1).filter(k=>k>=0);if(!v.length)return-1;
 const s=v.map((k,j)=>{const coda=Math.max(0,j+1<v.length?v[j+1]-k-2:p.length-k-1),q=(LONG.has(p[k])?1:0)+coda;return[k,q===0?1:q===1?2:3]}),n=s.length;
 if(n===1)return s[0][0];if(s[n-1][1]===3)return s[n-1][0];if(s[n-2][1]>=2||n===2)return s[n-2][0];return s[n-3][0]}
const PUN='،,.؟?!:;؛…',PMAP={'،':',',',':',','.':'.','؟':'?','?':'?','!':'!','؛':';',';':';',':':':','…':'…'};
const normal=t=>t.normalize('NFC').replace(/ـ/g,'').replace(/["'«»“”()\[\]{}<>*_~`]/g,' ').replace(/\s*-\s*/g,' ').replace(/\s+/g,' ').trim();
function phrases(t){const a=normal(t).split(new RegExp('(['+PUN.replace(/[.?]/g,'\\$&')+']+)')),o=[];for(let i=0;i<a.length;i+=2){const h=a[i].trim(),u=(a[i+1]||'')[0]||'';if(h)o.push([h,u]);else if(u&&o.length)o[o.length-1][1]=o[o.length-1][1]||u}return o}
const HUM=new Set(['هم','أنتم','لكم','عليهم','بكم','منهم']);
function phonemize(text,symbols){
 const S=[],T=[],put=(s,t=0)=>{const pu=',.?!;:…'.includes(s);if(pu&&S.length&&',.?!;:…'.includes(S[S.length-1]))return;if(pu&&S[S.length-1]==='<sp>'){S.pop();T.pop()}S.push(s);T.push(t)};
 put('<bos>');const ph=phrases(text);
 ph.forEach(([h,u],pi)=>{const w=h.split(' ').filter(Boolean),pw=w.map((x,j)=>wordPhones(x,j===0,j===w.length-1));
  for(let j=1;j<pw.length;j++)if(pw[j][1]&&pw[j-1][0].length){const pr=pw[j-1][0],l=pr[pr.length-1][0],b=strip(w[j-1]);
   if(LONG.has(l))pr[pr.length-1]=[l[0],false];else if(!VOW.has(l))pr.push([HUM.has(b)?'u':b==='من'?'a':'i',false])}
  for(let j=1;j<pw.length;j++)if(strip(w[j])==='الله'&&pw[j-1][0].length&&pw[j-1][0].at(-1)[0]==='i')pw[j][0]=pw[j][0].map(([p,o])=>[p==='lˤ'?'l':p,o]);
  pw.forEach(([q],j)=>{if(!q.length)return;const p=emphasis(q.map(x=>x[0])),st=stress(p);if(j)put('<sp>');p.forEach((x,k)=>put(x,k===st?1:0))});
  if(u)put(PMAP[u]||',');else if(pi<ph.length-1)put('<sp>')});
 put('<eos>');const id=new Map(symbols.map((s,i)=>[s,i]));return{symbols:S,ids:S.map(s=>id.get(s)??id.get('<unk>')),stress:T}}
// الأرقام
const ON=['صِفْر','وَاحِدْ','اِثْنَانِ','ثَلَاثَةْ','أَرْبَعَةْ','خَمْسَةْ','سِتَّةْ','سَبْعَةْ','ثَمَانِيَةْ','تِسْعَةْ'],TE=['عَشَرَةْ','أَحَدَ عَشَرْ','اِثْنَا عَشَرْ','ثَلَاثَةَ عَشَرْ','أَرْبَعَةَ عَشَرْ','خَمْسَةَ عَشَرْ','سِتَّةَ عَشَرْ','سَبْعَةَ عَشَرْ','ثَمَانِيَةَ عَشَرْ','تِسْعَةَ عَشَرْ'],
TN=['','','عِشْرُونْ','ثَلَاثُونْ','أَرْبَعُونْ','خَمْسُونْ','سِتُّونْ','سَبْعُونْ','ثَمَانُونْ','تِسْعُونْ'],HU=['','مِائَةْ','مِئَتَانْ','ثَلَاثُمِئَةْ','أَرْبَعُمِئَةْ','خَمْسُمِئَةْ','سِتُّمِئَةْ','سَبْعُمِئَةْ','ثَمَانِمِئَةْ','تِسْعُمِئَةْ'];
const SC=[[1e9,'مِلْيَارْ','مِلْيَارَانْ','مِلْيَارَاتْ'],[1e6,'مِلْيُونْ','مِلْيُونَانْ','مَلَايِينْ'],[1000,'أَلْفْ','أَلْفَانْ','آلَافْ']],AND=' وَ';
const u1000=n=>{const p=[],h=Math.floor(n/100),r=n%100;if(h)p.push(HU[h]);if(r)p.push(r<10?ON[r]:r<20?TE[r-10]:r%10?ON[r%10]+AND+TN[Math.floor(r/10)]:TN[r/10]);return p.join(AND)};
function num(n){if(!n)return ON[0];if(n>=1e12)return[...String(n)].map(d=>ON[+d]).join(' ');const p=[];for(const[v,a,b,c]of SC){const k=Math.floor(n/v);n%=v;if(k)p.push(k===1?a:k===2?b:u1000(k)+' '+(k<=10?c:a))}if(n)p.push(u1000(n));return p.join(AND)}
const each=s=>[...s].map(d=>ON[+d]).join(' '),whole=s=>(s.length>1&&s[0]==='0')||s.length>12?each(s):num(+s),frac=s=>s[0]==='0'||s.length>3?each(s):num(+s);
const MO=['يَنَايِرْ','فِبْرَايِرْ','مَارِسْ','أَبْرِيلْ','مَايُو','يُونْيُو','يُولْيُو','أَغُسْطُسْ','سِبْتَمْبَرْ','أُكْتُوبَرْ','نُوفَمْبَرْ','دِيسَمْبَرْ'],CUR={'$':'دُولَارْ','€':'يُورُو'};
const numbers=t=>t.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
 // التاريخ: يوم/شهر/سنة
 .replace(/(^|[^\d\/])(\d{1,2})\/(\d{1,2})\/(\d{4})(?![\d\/])/g,(a,b,d,m,y)=>+d>0&&+d<32&&MO[m-1]?b+num(+d)+' '+MO[m-1]+' '+num(+y):a)
 // 1.500.000: نقطتان فأكثر تعني آلافا. أما 1.500 وحدها فتبقى كسرا
 .replace(/(^|[^\d.])(\d{1,3}(?:\.\d{3}){2,})(?![\d.]*\d)/g,(_,b,n)=>b+n.replace(/\./g,''))
 .replace(/([$€])\s*(\d[\d.,٬٫]*\d|\d)/g,(_,c,n)=>n+' '+CUR[c]+' ').replace(/(\d)\s*([$€])/g,(_,n,c)=>n+' '+CUR[c]+' ')
 .replace(/\+\s*(?=\d)/g,' زَائِدْ ')
 .replace(/(^|[\s(\[:،,؛«"])(وَ?)?[-−](?=\d)/g,(_,b,w)=>b+(w?'وَ':'')+'نَاقِصْ ').replace(/(\d{1,3}(?:[,٬]\d{3})+|\d+)(?:[.٫](\d+))?(\s*[%٪])?/g,(_,w,f,p)=>' '+whole(w.replace(/[,٬]/g,''))+(f?' فَاصِلَةْ '+frac(f):'')+(p?' فِي الْمِئَةْ':'')+' ').replace(/[ \t]+/g,' ').trim();
// نص طويل: جملة جملة
// الجملة الطويلة تُقسم عند الفواصل، ثم بين الكلمات: أقل ذاكرة، ولا يتجاوز النص حد المحرك
const FOREIGN={'پ':'ب','ڤ':'ف','ڨ':'ق','گ':'ك','چ':'ج','ژ':'ج','ک':'ك','ی':'ي'},MAXL=200,blen=s=>strip(s).length;
function pack(parts,max){const o=[];let b='';for(const q of parts){if(b&&blen(b)+blen(q)+1>max){o.push(b);b=''}b+=(b?' ':'')+q}if(b)o.push(b);return o}
function words(s){if(blen(s)<=MAXL)return[s];const o=[],w=s.split(/\s+/).flatMap(x=>blen(x)<=MAXL?[x]:x.match(/[\s\S]{1,80}/g));let b=[];for(const x of w){const n=blen(b.join(' '));if(b.length&&(n+blen(x)+1>MAXL||(n>MAXL*.6&&x[0]==='و'&&x.length>3))){o.push(b.join(' ')+'،');b=[]}b.push(x)}if(b.length)o.push(b.join(' '));return o}
function split(t){const o=[];for(let s of numbers(t.replace(/[پڤڨگچژکی]/g,c=>FOREIGN[c])).replace(/([.!?؟…])\s+/g,'$1\n').split(/\n+/)){s=s.trim();if(!s)continue;if(!/[.!?؟…،,:؛]$/.test(s))s+='.';if(blen(s)<=MAXL)o.push(s);else o.push(...pack(s.replace(/([،,;؛:])\s+/g,'$1\n').split('\n'),MAXL).flatMap(words))}return o}
async function speak(ort,session,meta,text,{voice=1,speed=1,pitch=0,range=1,gap=.28,onpart}={}){
 const R=meta.sample_rate,W=[],G=[],i64=a=>new ort.Tensor('int64',BigInt64Array.from(a.map(BigInt)),[1,a.length]),f=v=>new ort.Tensor('float32',Float32Array.of(v),[1]);const S=split(text);
 for(let i=0;i<S.length;i++){const p=phonemize(S[i],meta.symbols);if(p.ids.length<4)continue;if(p.ids.length>meta.max_tokens-12)throw Error('long');
  const r=await session.run({tokens:i64(p.ids),stress:i64(p.stress),voice:new ort.Tensor('int64',BigInt64Array.of(BigInt(voice)),[1]),speed:f(speed),pitch_shift:f(pitch*.058),pitch_range:f(range)});W.push(Float32Array.from(r.audio.data));G.push(Math.round((/[.!?؟…]$/.test(S[i])?gap:gap*.45)*R));if(onpart)await onpart((i+1)/S.length)}
 const n=W.reduce((a,b,i)=>a+b.length+(i<W.length-1?G[i]:0),0),o=new Float32Array(Math.max(0,n));let k=0,mx=0;W.forEach((w,i)=>{o.set(w,k);k+=w.length+G[i]});for(const v of o)mx=Math.max(mx,Math.abs(v));if(mx)for(let i=0;i<o.length;i++)o[i]*=.9/mx;return o}
function wav(a,R){const b=new DataView(new ArrayBuffer(44+a.length*2)),s=(o,t)=>[...t].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));s(0,'RIFF');b.setUint32(4,36+a.length*2,true);s(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,R,true);b.setUint32(28,R*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);s(36,'data');b.setUint32(40,a.length*2,true);a.forEach((v,i)=>b.setInt16(44+i*2,Math.max(-1,Math.min(1,v))*32767,true));return b.buffer}
const api={phonemize,numbers,split,speak,wav};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Qira=api})(globalThis);
