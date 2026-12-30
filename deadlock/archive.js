const $=s=>document.querySelector(s), panel=$('#panel')
const records=[
['ANDERSON','앤더슨','185','검은 더블 수트와 짙은 수염.','셋이 자기 몫을 부르는 동안 앤더슨은 말없이 기다린다. 누가 먼저 고개를 숙이는지 보고 나서 입을 열 생각이다.','금고 얘기는 됐어. 내일부터 누가 명령을 내리지?','금고 열쇠','VAULT KEY','앤더슨','대부가 생전에 단 한 벌만 남긴 황동 열쇠. 앤더슨은 테이블 위에 열쇠를 놓고 그 위를 손바닥으로 덮는다.','열쇠를 넘겨받는 순간부터 나머지 세 사람은 그에게 금고를 열어 달라고 부탁해야 한다.'],
['CROW','크로우','180','은빛 수염과 짙은 조끼.','크로우는 서명란이 네 개 있는 합의서를 꺼낸다. 그가 가장 먼저 이름을 적었지만 아무도 펜을 받아 들지 않는다.','넷으로 나누면 오늘 여기서 끝낼 수 있어.','분배 합의서','AGREEMENT','크로우','현금과 금괴를 네 몫으로 나눈다는 조항 아래, 항구의 관할권은 현행대로 유지한다는 한 줄이 적혀 있다.','크로우가 지키려는 건 자기 부두다. 오늘 밤 한 푼도 더 받지 못해도 내일 아침 배가 들어오면 된다.'],
['FELIX','펠릭스','195','아이보리 수트와 검은 셔츠. 왼손잡이.','마지막으로 도착한 펠릭스가 대부의 의자를 끌어당긴다. 다른 세 사람의 시선이 그에게 쏠린다.','비어 있길래 앉았는데.','회중시계','POCKET WATCH','펠릭스','펠릭스는 누군가 말을 길게 끌 때마다 시계 뚜껑을 연다. 잠시 뒤, 딸깍 소리와 함께 상대의 말을 끊는다.','발언 순서를 정하던 사람은 늘 대부였다. 오늘은 펠릭스가 그 일을 맡았다.'],
['BRIAN','브라이언','180','올리브색 야전 상의와 말발굽 모양 콧수염.','브라이언은 지난 십 년간 상납한 액수를 한 해씩 짚어 나간다. 크로우가 합의서를 밀어 주자 종이를 뒤집어 계산을 시작한다.','장부를 펴. 누가 여길 먹여 살렸는지 보자고.','소형 녹음기','TAPE RECORDER','브라이언','대부와의 마지막 독대가 담긴 테이프. 브라이언은 재생 버튼에 엄지를 얹고 나머지 세 사람을 번갈아 본다.','대부가 각자에게 어떤 약속을 했는지 아는 사람은 없다. 테이프가 돌아가기 전까지는.']]
const agenda=['새 지휘권의 향방','균등 분배와 관할권 유지','대부의 자리 승계','상납액에 비례한 배분']
const frames=[[1456,372,284,-26],[1680,407,282,-36],[1344,252,233,6],[1456,352,253,7]]
const art=[
'<path d="M43 42a18 18 0 1 1 0-14h55v9h-6v8h-9v-8h-8v5H43zM44 32h51"/><circle cx="20" cy="35" r="5"/>',
'<path d="M29 6h48l10 10v49H29zM77 6v11h10M38 21h24M38 27h39M38 33h39M38 39h39M38 52h15m9 0h15M38 58h15m9 0h15M36 51q20-15 10 1l6-4"/>',
'<circle cx="55" cy="39" r="25"/><circle cx="55" cy="39" r="21"/><path d="M52 14v-4h6v4M55 10a4 4 0 1 1 .1 0M55 22v3M55 53v3M38 39h3M69 39h3M55 27v12l-12 7M72 26l-9 10 4 5-5 8"/>',
'<rect x="18" y="8" width="74" height="54" rx="4"/><circle cx="40" cy="29" r="13"/><circle cx="70" cy="29" r="13"/><path d="M37 29h6m24 0h6M32 39l13 7h20l13-7M25 51h60M29 56h7m4 0h7m5 0h7m5 0h7m5 0h7"/>']
let seen=new Set()
try{seen=new Set(JSON.parse(localStorage.getItem('deadlock-v2')||'[]'))}catch{}
function frame(i){let [w,x,c,y]=frames[i];return '--w:'+100*w/c+'%;--x:'+(50-100*x/c)+'%;--y:'+(-100*y/c)+'%'}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>', pic=i=>'<span class="photo" data-subject="'+i+'" style="'+frame(i)+'"><img src="p'+i+'.webp" alt="'+records[i][1]+' 정면 사진">'+(i<2?'<span aria-hidden="true" class="crown"><img src="p'+i+'.webp" alt=""></span>':'')+'<em>S–0'+(i+1)+'</em></span>', drawing=i=>'<svg class="art" aria-hidden="true" viewBox="0 0 110 70">'+art[i]+'</svg>'
const count=t=>records.filter((_,i)=>seen.has(t+i)).length
function refresh(){
 try{localStorage.setItem('deadlock-v2',JSON.stringify([...seen]))}catch{}
 $('#viewed').textContent=count('p')+' / 4 열람'
 $('#count').textContent=count('e')+' / 4 확인'
 $('#people').innerHTML=records.map(([en,ko],i)=>`<button class="person" data-open="p${i}">${pic(i)}<span class="strip"><b>${en}</b><small>${ko}</small>${icon('plus')}</span></button>`).join('')
 $('#items').innerHTML=records.map((r,i)=>`<button class="row" data-open="e${i}"><small>E–0${i+1}</small>${drawing(i)}<b>${r[6]}</b><span>${r[7]}</span><span class="read">${seen.has('e'+i)?'열람 완료':'미열람'}</span>${icon('plus')}</button>`).join('')
 $('#result').innerHTML=count('e')===4?'<button class="link" data-open="memo">비공개 회담록 열람 <span>UNSEALED +</span></button>':'네 사람의 소지품을 모두 열람하면 비공개 회담록이 공개됩니다.'
}
const link=(id,label,sub)=>`<button class="link" data-open="${id}">${label}<span>${sub} ＋</span></button>`
let last
function openPage(id){
 if(!panel.open)last=document.activeElement?.dataset.open||'reset'
 let head,body
 if(id==='report'){
 head='DL–064  /  MEETING BRIEF'
 body=`<div class="meta">1964 &nbsp; / &nbsp; 영국 항구 지구</div><h2><b>DEADLOCK</b></h2><p>대부가 죽은 날 저녁, 부두를 나눠 지배하던 네 조직의 대표가 창고에 모였다. 회담 안건은 대부가 남긴 금고와 관할 구역의 분배였다.</p><h3>회담 조건</h3><p>네 사람 모두 서명해야 금고를 연다. 크로우가 합의서를 펼치자 브라이언이 계산부터 다시 하자고 맞선다. 그때 펠릭스가 대부의 자리에 앉는다.</p><div class="redact">앤더슨이 금고 열쇠를 거둬들인다. 네 사람의 손이 일제히 허리로 내려간다.</div><h3>회의 참석자</h3>`+records.map((r,i)=>link('p'+i,r[1],r[0])).join('')
 }else if(id==='memo'){
 head='DL–064  /  SUPPLEMENT'
 body='<h2>비공개 회담록</h2><p class="meta">녹음 발췌　/　회담 중반</p><p>크로우　“그 의자는 비워 두기로 했잖아.”</p><p>펠릭스　“언제까지? 저 양반이 돌아올 때까지?”</p><p>브라이언　“일어나. 내가 두 번 말하게 하지 마.”</p><p class="redact">의자 다리가 바닥을 긁는다. 잠시 뒤, 열쇠가 테이블 위에 떨어진다.</p><p>앤더슨　“이제야 다들 원하는 걸 말하는군.”</p>'+link('p0','앤더슨 인물 파일','S–01')
 }else if(id==='reset'){
 head='LOCAL ARCHIVE'
 body='<h2>열람 기록을 초기화할까?</h2><p>이 브라우저에 저장된 열람 표시가 사라지고 회담록이 다시 가려집니다.</p><button class="primary" id="clear">초기화</button>'
 }else{
 const i=+id[1],t=id[0],r=records[i];seen.add(id)
 if(t==='p'){
 head='SUBJECT FILE  /  S–0'+(i+1)
 body=`<div class="profile">${pic(i)}<div><h2><b>${r[0]}</b>${r[1]}</h2><div class="meta">신장　${r[2]} cm</div><p>${r[3]}</p></div></div><h3>협상 목표</h3><p>${agenda[i]}</p><h3>회담에서</h3><p>${r[4]}</p><p class="redact">“${r[5]}”</p><h3>속내</h3><p>${seen.has('e'+i)?r[10]:'소지품 열람 후 공개됩니다.'}</p>`+link('e'+i,r[6]+' 열람','E–0'+(i+1))
 }else{
 head='PERSONAL EFFECTS  /  E–0'+(i+1)
 body=drawing(i)+`<h2><b>${r[7]}</b>${r[6]}</h2><div class="meta">소지인　${r[8]}</div><p>${r[9]}</p><h3>속내</h3><p class="redact">${r[10]}</p>`+link('p'+i,r[1]+' 인물 파일','S–0'+(i+1))+(count('e')===4?link('memo','비공개 회담록','OPEN'):'')
 }
 body+=`<div class="tools"><button data-open="${t+(i+3)%4}">이전 기록</button><button data-open="report">회담 개요</button><button data-open="${t+(i+1)%4}">다음 기록</button></div>`
 }
 refresh()
 $('#sheet').innerHTML='<div class="top"><span>'+head+'</span><button id="close" aria-label="닫기">'+icon('cross')+'</button></div><div class="inside">'+body+'</div>'
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('#close').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b?.dataset.open)openPage(b.dataset.open)
 if(b?.id==='reset')openPage('reset')
 if(b?.id==='clear'){seen.clear();refresh();panel.close()}
 if(b?.id==='close'||e.target===panel)panel.close()
})
panel.onclose=()=>document.querySelector('[data-open="'+last+'"],#'+last)?.focus({preventScroll:true})
refresh()

let ctx
$('#sound').onclick=async function(){
 try{
 if(!ctx){
 ctx=new AudioContext();let buf=ctx.createBuffer(2,ctx.sampleRate*6,ctx.sampleRate)
 for(let j=0;j<2;j++){let v=buf.getChannelData(j);for(let i=0;i<v.length;i++)v[i]=(Math.random()*2-1)*(.8+.13*Math.cos(i*2*Math.PI/v.length*3))}
 let src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 src.buffer=buf;src.loop=true;filter.frequency.value=1250;gain.gain.value=.15;src.connect(filter).connect(gain).connect(ctx.destination);src.start()
 }
 let on=this.getAttribute('aria-pressed')!=='true'
 await (on?ctx.resume():ctx.suspend());this.setAttribute('aria-pressed',on);this.setAttribute('aria-label',on?'빗소리 끄기':'빗소리 켜기');this.querySelector('span').textContent=on?'SOUND ON':'SOUND OFF'
 }catch{this.textContent='오디오 사용 불가'}
}


const flowModal=$('#detail'), flowContent=$('#flowContent'), visited=new Set()
let step=0
function tabChange(){
 const making=location.hash==='#making'
 for(const n of ['case','subjects','evidence'])$('#'+n).hidden=making
 $('#making').hidden=!making
 document.querySelectorAll('nav a').forEach(a=>a.hash===(making?'#making':'#case')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(flowModal.open)flowModal.close()
 if(['#case','#making'].includes(location.hash))window.scrollTo({top:0,behavior:'instant'})
}
addEventListener('hashchange',tabChange);tabChange()
function openStep(i){
 if(!(i>=1&&i<=17))return
 step=i
 visited.add(i)
 $('#progress').textContent='열람 '+visited.size+' / 17'
 $('[data-stage="'+i+'"]').classList.add('read')
 $('#stepCount').textContent='PRODUCTION    /    '+String(i).padStart(2,'0')+' — 17'
 flowContent.replaceChildren($('#s'+i).content.cloneNode(true))
 $('#prevStep').disabled=i===1
 $('#nextStep').textContent=i===17?'전체 흐름으로 ↑':'다음 단계 →'
 if(!flowModal.open)flowModal.showModal()
 flowModal.scrollTop=0
 $('#stepTitle').focus({preventScroll:true})
}
document.querySelectorAll('[data-stage]').forEach(el=>el.onclick=()=>openStep(+el.dataset.stage))
$('#prevStep').onclick=()=>openStep(step-1)
$('#nextStep').onclick=()=>step===17?flowModal.close():openStep(step+1)
$('#exitStep').onclick=()=>flowModal.close()
flowModal.onclick=e=>{if(e.target===flowModal)flowModal.close()}
flowModal.onclose=()=>{flowContent.replaceChildren();$('[data-stage="'+step+'"]').focus({preventScroll:true})}
$('#clearProgress')?.addEventListener('click',()=>{visited.clear();$('#progress').textContent='열람 0 / 17';document.querySelectorAll('[data-stage]').forEach(el=>el.classList.remove('read'))})
