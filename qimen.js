// ========== 奇門遁甲（時家奇門・拆補法）==========
// 說明：依起局時間排出九宮盤（八門、九星、八神、天地盤干），再用使用者的八字（日主、用神）做白話說明。
// 奇門遁甲流派很多（拆補、置閏、茅山等），這裡採用常見的「拆補法」，僅供參考。
const QM_TERMS=["冬至","小寒","大寒","立春","雨水","驚蟄","春分","清明","穀雨","立夏","小滿","芒種","夏至","小暑","大暑","立秋","處暑","白露","秋分","寒露","霜降","立冬","小雪","大雪"];
const QM_JU=[[1,7,4],[2,8,5],[3,9,6],[8,5,2],[9,6,3],[1,7,4],[3,9,6],[4,1,7],[5,2,8],[4,1,7],[5,2,8],[6,3,9],
             [9,3,6],[8,2,5],[7,1,4],[2,5,8],[1,4,7],[9,3,6],[7,1,4],[6,9,3],[5,8,2],[6,9,3],[5,8,2],[4,7,1]];
const QM_DI=["戊","己","庚","辛","壬","癸","丁","丙","乙"];                 // 六儀三奇
const QM_RING=[1,8,3,4,9,2,7,6];                                           // 外圈順時針：坎艮震巽離坤兌乾
const QM_STAR_HOME={1:"天蓬",2:"天芮",3:"天沖",4:"天輔",5:"天禽",6:"天心",7:"天柱",8:"天任",9:"天英"};
const QM_DOOR_HOME={1:"休門",2:"死門",3:"傷門",4:"杜門",5:"死門",6:"開門",7:"驚門",8:"生門",9:"景門"};
const QM_NAME={1:"坎",2:"坤",3:"震",4:"巽",5:"中",6:"乾",7:"兌",8:"艮",9:"離"};
const QM_DIR={1:"北",2:"西南",3:"東",4:"東南",5:"中央",6:"西北",7:"西",8:"東北",9:"南"};
const QM_WX={1:"水",2:"土",3:"木",4:"木",5:"土",6:"金",7:"金",8:"土",9:"火"};
const QM_BR_PAL=[1,8,8,3,4,4,9,2,2,7,6,6];                                 // 地支落宮：子丑寅卯辰巳午未申酉戌亥
const QM_GODS_YANG=["值符","螣蛇","太陰","六合","白虎","玄武","九地","九天"];
const QM_GODS_YIN=["值符","螣蛇","太陰","六合","勾陳","朱雀","九地","九天"];

const QM_DOOR_TXT={"開門":"開創、新的開始，適合求職、談事情、出遠門","休門":"休息、貴人、合作，安穩順心","生門":"賺錢、成長、生機，適合做生意與理財",
 "傷門":"競爭、受傷、衝突，不適合硬碰硬","杜門":"阻塞、保密、卡住，事情比較難推進","景門":"文書、考試、曝光與名聲，但容易流於表面",
 "死門":"停滯、結束、不順，適合處理舊事、不適合開新局","驚門":"驚嚇、口舌、變動，要小心消息與是非"};
const QM_STAR_TXT={"天蓬":"風險與波動較大，要防小人與意外","天芮":"問題、毛病、需要補救，要注意健康","天沖":"行動快、衝勁足，但容易急","天輔":"貴人、學習、文教，很吉利",
 "天禽":"穩定居中，比較中正平安","天心":"智慧、策劃、醫藥，很吉利","天柱":"口舌、破壞，適合守成不適合冒進","天任":"踏實穩重，適合累積與置產","天英":"熱度高、愛面子，容易急躁或虛名"};
const QM_GOD_TXT={"值符":"貴人與主導力，是最強的助力","螣蛇":"虛驚、糾纏、反覆，心思容易亂","太陰":"暗中助力、低調布局","六合":"人和、合作與感情，容易有人幫忙",
 "白虎":"強勢與衝突，要防傷害","玄武":"暗昧、欺騙、損失，要防小人","九地":"穩固、潛藏，適合守成","九天":"高遠、行動、擴張，適合往前衝",
 "勾陳":"拖延、牽制，事情不容易放手","朱雀":"口舌、文書與消息，要注意言語"};
const QM_GOOD_DOOR=["開門","休門","生門"],QM_BAD_DOOR=["死門","驚門","傷門"];
const QM_GOOD_STAR=["天輔","天心","天任","天禽"],QM_BAD_STAR=["天蓬","天芮","天柱","天英"];
const QM_GOOD_GOD=["值符","太陰","六合","九地","九天"],QM_BAD_GOD=["螣蛇","白虎","玄武","勾陳","朱雀"];

const qmNext=(p,dir)=>((p-1+dir+9)%9)+1;

function qmChart(y,m,d,hz){
  const b=calcBazi(y,m,d,hz),P=b.P,dIdx=b.dIdx;
  const hIdx=sexa(P[3][0],P[3][1]);
  // 1) 拆補法定局：符頭（最近的甲／己日）→ 三元；符頭當天所處的節氣 → 局數
  const back=dIdx%5,fu=new Date(Date.UTC(y,m-1,d-back));
  const fuIdx=dIdx-back,fb=fuIdx%12,yuan=[0,3,6,9].includes(fb)?0:[2,5,8,11].includes(fb)?1:2;
  const lon=sunLon(jdOf(fu.getUTCFullYear(),fu.getUTCMonth()+1,fu.getUTCDate(),12));
  const ti=Math.floor(mod(lon-270,360)/15),yang=ti<12,ju=QM_JU[ti][yuan];
  // 2) 地盤
  const earth={};QM_DI.forEach((s,k)=>{earth[yang?qmNext(ju,k):qmNext(ju,-k)]=s});
  const earthPal=s=>+Object.keys(earth).find(p=>earth[p]===s);
  const to2=p=>p===5?2:p;
  // 3) 旬首、值符、值使
  const xun=Math.floor(hIdx/10),xunStem=["戊","己","庚","辛","壬","癸"][xun],xunPal=earthPal(xunStem);
  const zhifuStar=QM_STAR_HOME[to2(xunPal)],zhishiDoor=QM_DOOR_HOME[xunPal];
  // 4) 天盤九星：值符星轉到時干所在宮
  const hStem=P[3][0]===0?xunStem:GAN[P[3][0]],tgtPal=to2(earthPal(hStem));
  const pos=p=>QM_RING.indexOf(to2(p)),delta=pos(tgtPal)-pos(xunPal);
  const cells={};for(let p=1;p<=9;p++)cells[p]={p,earth:earth[p],stars:[],tian:[],door:"",god:""};
  for(let h=1;h<=9;h++){if(h===5)continue;const np=QM_RING[mod(pos(h)+delta,8)];
    cells[np].stars.push(QM_STAR_HOME[h]);cells[np].tian.push(earth[h]);
    if(h===2){cells[np].stars.push("天禽");cells[np].tian.push(earth[5])}}
  // 5) 人盤八門：值使門依「時辰離旬首幾步」前進（陽遁順、陰遁逆）
  const steps=hIdx-xun*10;let lp=xunPal;for(let i=0;i<steps;i++)lp=qmNext(lp,yang?1:-1);
  const doorDelta=pos(lp)-pos(xunPal);
  for(let h=1;h<=9;h++){if(h===5)continue;const np=QM_RING[mod(pos(h)+doorDelta,8)];cells[np].door=QM_DOOR_HOME[h]}
  // 6) 八神：值符在天盤值符星的位置，陽遁順排、陰遁逆排
  const gods=yang?QM_GODS_YANG:QM_GODS_YIN,tp=QM_RING.indexOf(tgtPal);
  for(let i=0;i<8;i++)cells[QM_RING[mod(tp+(yang?i:-i),8)]].god=gods[i];
  // 空亡、驛馬
  const kw=kongwang(hIdx),kongPals=[...new Set(kw.map(z=>QM_BR_PAL[z]))];
  const hz2=P[3][1];
  const horsePal=[8,2,6,4][[[8,0,4],[2,6,10],[5,9,1],[11,3,7]].findIndex(a=>a.includes(hz2))];   // 申子辰→寅(艮) 寅午戌→申(坤) 巳酉丑→亥(乾) 亥卯未→巳(巽)
  return{cells,yang,ju,yuan,term:QM_TERMS[ti],zhifuStar,zhishiDoor,xunStem,xunPal,tgtPal,P,hIdx,kongPals,horsePal,
    hourGZ:GAN[P[3][0]]+ZHI[P[3][1]],dayGZ:GAN[P[2][0]]+ZHI[P[2][1]],dayStem:P[2][0],hStem};
}
function qmScore(c,chart){
  let s=0;
  s+=QM_GOOD_DOOR.includes(c.door)?2:QM_BAD_DOOR.includes(c.door)?-2:0;
  c.stars.forEach(t=>{s+=QM_GOOD_STAR.includes(t)?1:QM_BAD_STAR.includes(t)?-1:0});
  s+=QM_GOOD_GOD.includes(c.god)?1:QM_BAD_GOD.includes(c.god)?-1:0;
  if(chart.kongPals.includes(c.p))s-=1;
  return s;
}

// ================= 畫面與白話解析 =================
const QM_HOURS=["子時（23:00–00:59）","丑時（01:00–02:59）","寅時（03:00–04:59）","卯時（05:00–06:59）","辰時（07:00–08:59）","巳時（09:00–10:59）","午時（11:00–12:59）","未時（13:00–14:59）","申時（15:00–16:59）","酉時（17:00–18:59）","戌時（19:00–20:59）","亥時（21:00–22:59）"];
const QM_TOPICS={
  "整體運勢":{about:"整體",focal:[["self"],["fu"]]},
  "事業工作":{about:"事業與工作",focal:[["door","開門"]],hint:"看「開門」，代表事業、工作機會與新的開始"},
  "財運":{about:"財運",focal:[["door","生門"]],hint:"看「生門」，代表賺錢與財源"},
  "感情":{about:"感情",focal:[["god","六合"]],hint:"看「六合」，代表人和、感情與合作"},
  "健康":{about:"健康",focal:[["star","天芮"],["star","天心"]],hint:"看「天芮」（病星，代表毛病）和「天心」（醫藥，代表能不能得到幫助）"},
  "考試學習":{about:"考試與學習",focal:[["door","景門"],["star","天輔"]],hint:"看「景門」（考試文書）和「天輔」（學習貴人）"},
  "出行搬遷":{about:"出遠門與搬遷",focal:[["door","開門"],["horse"]],hint:"看「開門」和「驛馬」，代表出行與移動"}};
const QM_SEL={date:"",hz:null,topic:"整體運勢",dir:""};
function qmDefaults(){
  const n=new Date();QM_SEL.date=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;
  QM_SEL.hz=Math.floor((n.getHours()+1)/2)%12;
}
function qmFind(chart,spec){
  const ps=[1,2,3,4,6,7,8,9],cs=chart.cells;
  if(spec[0]==="door")return ps.find(p=>cs[p].door===spec[1]);
  if(spec[0]==="god")return ps.find(p=>cs[p].god===spec[1]);
  if(spec[0]==="star")return ps.find(p=>cs[p].stars.includes(spec[1]));
  if(spec[0]==="horse")return chart.horsePal;
  if(spec[0]==="fu")return chart.tgtPal;
  if(spec[0]==="self")return qmSelfPal(chart);
}
function qmSelfPal(chart){                       // 使用者日主（日干）在地盤的位置；甲用旬首儀
  const stem=chart.userStem===0?null:GAN[chart.userStem];
  const s=stem||chart.xunStem;
  const e=[1,2,3,4,5,6,7,8,9].find(p=>chart.cells[p].earth===s);return e===5?2:e;
}
function qmVerdict(sc){return sc>=3?"非常有利":sc>=1?"偏順":sc===0?"普通":"比較不順"}
function qmElemNote(p){
  if(!BZ_CUR)return"";
  const wx=QM_WX[p];
  if(BZ_CUR.yong.includes(wx))return`這一宮五行屬${wx}，剛好是你八字的用神，對你更有加分。`;
  if(BZ_CUR.ji&&BZ_CUR.ji.includes(wx))return`這一宮五行屬${wx}，是你八字比較不喜歡的五行，效果要打點折扣。`;
  return"";
}
function qmCellDesc(c){
  const parts=[];
  if(c.door)parts.push(`${c.door}：${QM_DOOR_TXT[c.door]}`);
  c.stars.filter(s=>s!=="天禽"||c.stars.length===1).forEach(s=>parts.push(`${s}：${QM_STAR_TXT[s]}`));
  if(c.god)parts.push(`${c.god}：${QM_GOD_TXT[c.god]}`);
  return parts;
}
function qmGridHtml(chart,sel){
  const layout=[4,9,2,3,5,7,8,1,6];
  const selfP=qmSelfPal(chart),focals=sel.focal.map(f=>qmFind(chart,f)).filter(Boolean);
  const cell=p=>{
    const c=chart.cells[p];
    const tags=[chart.kongPals.includes(p)?'<i class="qm-t k">空</i>':"",chart.horsePal===p?'<i class="qm-t h">馬</i>':"",selfP===p?'<i class="qm-t s">你</i>':"",focals.includes(p)?'<i class="qm-t f">★</i>':""].join("");
    if(p===5)return`<div class="qm-c c5"><div class="qm-pn">中５</div><div class="qm-mid">${chart.cells[5].earth}</div><small>中宮寄坤二</small></div>`;
    const sc=qmScore(c,chart);
    return`<div class="qm-c ${sc>=2?"good":sc<=-2?"bad":""}"><div class="qm-pn">${QM_NAME[p]}${p}　${QM_DIR[p]}</div><div class="qm-tags">${tags}</div>
      <div class="qm-god">${c.god}</div><div class="qm-star">${c.stars.join("・")}<small>${c.tian.join("")}</small></div>
      <div class="qm-door">${c.door}</div><div class="qm-earth">${c.earth}</div></div>`};
  return`<div class="qm-grid">${layout.map(cell).join("")}</div>
    <p class="qm-leg"><small>每格由上到下：八神／天盤九星與天盤干／八門／地盤干。<i class="qm-t s">你</i>＝你的日主位置　<i class="qm-t f">★</i>＝你問的事要看的位置　<i class="qm-t k">空</i>＝空亡　<i class="qm-t h">馬</i>＝驛馬。綠底＝吉、紅底＝凶。</small></p>`;
}
function qmReadHtml(chart,topicName,date,hz){
  const sel=QM_TOPICS[topicName],cs=chart.cells,out=[];
  const yangTxt=chart.yang?"陽遁：氣勢向上，適合主動出擊、開創新局。":"陰遁：氣勢內斂，適合守成、等待時機、先穩住再說。";
  out.push(`<p>這一局是<b>${chart.yang?"陽遁":"陰遁"}${chart.ju}局</b>（${chart.term}・${["上","中","下"][chart.yuan]}元）。${yangTxt}</p>
    <p>主導這一局的「值符」是<b>${chart.zhifuStar}</b>（${QM_STAR_TXT[chart.zhifuStar]}），負責做事的「值使」是<b>${chart.zhishiDoor}</b>（${QM_DOOR_TXT[chart.zhishiDoor]}）。</p>`);
  // 你自己
  const sp=qmSelfPal(chart),sc=cs[sp],ss=qmScore(sc,chart);
  const dayStemName=GAN[chart.userStem];
  out.push(`<h5>你自己的狀況</h5><p>你的日主是「${dayStemName}${GAN_WX[chart.userStem]}」，在這一局落在<b>${QM_NAME[sp]}${sp}宮（${QM_DIR[sp]}方）</b>。這一宮的狀況：</p><ul class="qm-ul">${qmCellDesc(sc).map(t=>`<li>${t}</li>`).join("")}</ul>
    <p>整體看起來<b>${qmVerdict(ss)}</b>。${qmElemNote(sp)}${chart.kongPals.includes(sp)?"不過你這一宮落在「空亡」，力量比較虛，不要把期待放太高。":""}</p>`);
  // 問的事
  const items=sel.focal.filter(f=>f[0]!=="self"&&f[0]!=="fu");
  if(topicName==="整體運勢"){
    const fp=chart.tgtPal;out.push(`<h5>整體運勢怎麼看</h5><p>看你自己所在的宮，和「值符」所在的宮（${QM_NAME[fp]}${fp}宮，${QM_DIR[fp]}方）。值符宮是這個時間最有力量的位置：</p><ul class="qm-ul">${qmCellDesc(cs[fp]).map(t=>`<li>${t}</li>`).join("")}</ul>`);
  }else{
    out.push(`<h5>你問的「${sel.about}」</h5><p class="qm-hint">${sel.hint}。</p>`);
    items.forEach(f=>{
      const p=qmFind(chart,f);const nm=f[0]==="horse"?"驛馬":f[1];
      if(!p){out.push(`<p>這一局「${nm}」沒有落在外圈，看不到明顯的訊號。</p>`);return}
      const c=cs[p],s=qmScore(c,chart);
      out.push(`<p><b>${nm}</b>落在<b>${QM_NAME[p]}${p}宮（${QM_DIR[p]}方）</b>，這一宮${qmCellDesc(c).join("；")}。整體<b>${qmVerdict(s)}</b>。${qmElemNote(p)}${chart.kongPals.includes(p)?"但落在空亡，要多留意結果會不會落空。":""}</p>`);
    });
    const ps=items.map(f=>qmFind(chart,f)).filter(Boolean),avg=ps.length?ps.reduce((a,p)=>a+qmScore(cs[p],chart),0)/ps.length:0;
    const adv=avg>=2?"這個時間點對這件事很有利，可以放心積極行動。":avg>=0.5?"整體偏順，穩穩去做就有機會。":avg>-1?"普通，結果要看你自己的準備與努力，不用特別期待，也不用太擔心。":"這個時間點比較不順，建議先守、先等，或改個時間再試。";
    out.push(`<p class="qm-adv">建議：${adv}</p>`);
  }
  // 吉方凶方
  const ps8=[1,2,3,4,6,7,8,9].map(p=>({p,s:qmScore(cs[p],chart)+(BZ_CUR&&BZ_CUR.yong.includes(QM_WX[p])?0.5:0)}));
  const best=ps8.filter(x=>x.s>=2).sort((a,b)=>b.s-a.s).slice(0,3),worst=ps8.filter(x=>x.s<=-2).sort((a,b)=>a.s-b.s).slice(0,2);
  out.push(`<h5>其他方位提醒</h5>`+(best.length?`<p>比較適合往<b>${best.map(x=>`${QM_DIR[x.p]}方（${cs[x.p].door}）`).join("、")}</b>辦事、見人、走動。</p>`:`<p>這個時間沒有特別突出的吉方，保持平常心就好。</p>`)
    +(worst.length?`<p>比較要避開：<b>${worst.map(x=>`${QM_DIR[x.p]}方（${cs[x.p].door}）`).join("、")}</b>。</p>`:""));
  // 好時段
  const [y,m,d]=date.split("-").map(Number);
  const hrs=Array.from({length:12},(_,h)=>{const c=qmChart(y,m,d,h);const t=QM_TOPICS[topicName].focal;const sc=t.map(f=>{const p=qmFind(c,f);return p?qmScore(c.cells[p],c):-1}).reduce((a,b)=>a+b,0)/t.length;return{h,sc}});
  const top=[...hrs].sort((a,b)=>b.sc-a.sc).slice(0,3),low=[...hrs].sort((a,b)=>a.sc-b.sc)[0];
  out.push(`<h5>這一天比較適合的時段（針對「${sel.about}」）</h5><p>比較適合：<b>${top.map(x=>QM_HOURS[x.h]).join("、")}</b>。比較不順：${QM_HOURS[low.h]}。</p>`);
  // 八字核對
  let bz="";
  if(BZ_CUR){const ys=BZ_CUR.yong.slice(0,2);
    bz=`<p>你的八字日主「${GAN[BZ_CUR.me]}${GAN_WX[BZ_CUR.me]}」，${BZ_CUR.strong?"本身力量比較足，適合自己主動出擊、做決定":"本身力量比較柔，適合多借助貴人、團隊與合作，不要一個人硬撐"}。參考用神是「${ys.join("、")}」，所以選方位、選時間時，可以優先考慮五行屬「${ys.join("、")}」的宮位，例如${ys.map(w=>`${w}：${[1,2,3,4,6,7,8,9].filter(p=>QM_WX[p]===w).map(p=>QM_DIR[p]+"方").join("、")}`).join("；")}。</p>`}
  else bz=`<p>你沒有填時辰，所以只能用你的日主「${GAN[chart.userStem]}」來核對。回到第一頁補上時辰，就能再加入八字用神做更完整的核對。</p>`;
  out.push(`<h5>對照你的八字</h5>${bz}`);
  out.push(`<p class="rd-note">奇門遁甲是看「時間與方位」的傳統術數，流派很多，這裡採常見的「拆補法」。內容是依規則整理的參考，不是預言，重大決定請再多方評估。</p>`);
  return out.join("");
}
function qmRun(){
  const date=document.getElementById("qm-date").value,hz=+document.getElementById("qm-hz").value,topic=document.getElementById("qm-topic").value;
  const dirV=document.getElementById("qm-dir").value;
  QM_SEL.date=date;QM_SEL.hz=hz;QM_SEL.topic=topic;QM_SEL.dir=dirV;
  const box=document.getElementById("qm-result");
  if(!date){box.innerHTML='<div class="card"><p class="err">請先選擇日期</p></div>';return}
  const [y,m,d]=date.split("-").map(Number);
  const chart=qmChart(y,m,d,hz);
  chart.userStem=calcBazi(S.y,S.m,S.d,S.hour===null?0:S.hour).P[2][0];
  const sel=QM_TOPICS[topic];
  box.innerHTML=`<div class="card qm-card"><h3>奇門命盤</h3>
    <p class="qm-head"><b>${y}/${m}/${d}　${QM_HOURS[hz]}</b><br>日柱 ${chart.dayGZ}　時柱 ${chart.hourGZ}　${chart.yang?"陽遁":"陰遁"} ${chart.ju} 局<br>值符 ${chart.zhifuStar}　值使 ${chart.zhishiDoor}　旬空 ${chart.kongPals.map(p=>QM_NAME[p]+p).join("、")}宮</p>
    ${qmGridHtml(chart,sel)}</div>
    ${dirV!==""?`<div class="card qm-card qm-dircard"><h3>🎯 他在你的${QM_DIRNAME[+dirV]}方，狀況如何？</h3>${qmDirHtml(chart,topic,+dirV)}</div>`:""}
    <div class="card qm-card"><h3>📍 方位與具體建議（${topic}）</h3>${qmActionHtml(chart,topic)}</div>
    <div class="card qm-card"><h3>白話解析（對照你的八字）</h3>${qmReadHtml(chart,topic,date,hz)}</div>`;
  const cb=document.getElementById("qm-comp-btn");if(cb)cb.onclick=qmCompass;
  box.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderQimen(){
  const el=document.getElementById("qimen");if(!el)return;
  if(!entitled(4)){el.innerHTML=gateChartTeaser(4,"奇門遁甲",["輸入起盤時間與想問的事","奇門命盤：九宮、八門、九星、八神","對照你的八字，用白話說明怎麼做比較好"]);return}
  if(!QM_SEL.date)qmDefaults();
  el.innerHTML=`<div class="card"><h3>奇門遁甲</h3>
    <p class="qm-intro">奇門遁甲是看「時間」與「方位」的傳統術數：選一個時間，排出當下的盤，看哪個方向、哪件事比較順。下面輸入時間和想問的事，按「起盤」，我會用你的八字幫你白話解說。</p>
    <label for="qm-date">日期</label><input id="qm-date" type="date" value="${QM_SEL.date}">
    <label for="qm-hz">時辰</label><select id="qm-hz">${QM_HOURS.map((t,i)=>`<option value="${i}"${i===QM_SEL.hz?" selected":""}>${t}</option>`).join("")}</select>
    <label for="qm-topic">想問什麼</label><select id="qm-topic">${Object.keys(QM_TOPICS).map(t=>`<option${t===QM_SEL.topic?" selected":""}>${t}</option>`).join("")}</select>
    <label for="qm-dir">他（或那件事）在你的哪個方向？（選填）</label>
    <select id="qm-dir"><option value="">不指定</option>${QM_DIRNAME.map((n,i)=>`<option value="${i}"${String(i)===String(QM_SEL.dir)?" selected":""}>${n}方（約 ${i*45}°）</option>`).join("")}</select>
    <small>例如：你想問的人在你的東邊、公司在你的西北邊。可以用手機指南針確認方向，選了之後會直接告訴你那個方向的狀況。</small>
    <button class="go" id="qm-go" type="button">起盤</button></div><div id="qm-result"></div>`;
  document.getElementById("qm-go").onclick=qmRun;
}

// ================= 方位與具體建議 =================
const QM_DEG={1:0,8:45,3:90,4:135,9:180,2:225,7:270,6:315};                 // 各宮中心的羅盤角度（正北為 0°，順時針）
const QM_DIRNAME=["北","東北","東","東南","南","西南","西","西北"];
const qmDirOf=deg=>QM_DIRNAME[Math.round(mod(deg,360)/45)%8];
const qmRange=p=>{const c=QM_DEG[p],lo=mod(c-22.5,360),hi=mod(c+22.5,360);return`${Math.round(lo)}°～${Math.round(hi)}°`};
const qmPos=(chart,p)=>`${QM_DIR[p]}方（${QM_NAME[p]}${p}宮，指南針約 ${QM_DEG[p]}°，範圍 ${qmRange(p)}）`;
const QM_PLAN={
 "整體運勢":{use:"想做重要的事，就選往這個方向、或朝向這個方向。",act:["這個時間整體偏順，想做的事可以大方去做，尤其是排在下面推薦的時段","重要的見面、決定盡量朝吉方進行","順的時候也別太滿，留一點餘地"],hold:["這個時間比較平淡或不順，先把事情整理好、不急著決定","需要出門就選吉方與好時段","改天或換個時段再起一次盤看看"]},
 "事業工作":{use:"面試、談合作、簽約、見客戶，可以選在這個方向的公司、場地，或談事情時座位朝向這個方向。",act:["適合主動出擊：投履歷、約面談、提案、簽約都可以安排","重要的事排在下面推薦的時段","找貴人或前輩推薦，比自己單打獨鬥更有效"],hold:["先不要急著做大決定，把資料、作品、簡報準備好","有機會先蒐集資訊，不急著簽約或離職","改約比較順的時段或日子再談"]},
 "財運":{use:"談生意、收款、找客戶，可以往這個方向走，或把店面、攤位、收款的位置朝向這個方向。",act:["適合談生意、收款、買賣與投資規劃","大筆金額仍要先評估風險、分批進行","往吉方找客戶或合作對象"],hold:["先守住現金，不要衝動投資或借錢給人","大筆支出、簽約晚幾天再決定","把帳目整理清楚，等好時機再出手"]},
 "感情":{use:"約會、相親、見面，可以選在這個方向的地點，約會時也可以讓自己面向這個方向。",act:["適合約會、表達心意、見面或見家長","主動聯絡、說出心裡話，順利的機會高","約會地點選在吉方，氣氛會比較好"],hold:["先別逼對方給答案，給彼此一點空間","先把話想清楚再說，避免說氣話","改天再約，氣氛會比較好"]},
 "健康":{use:"看診、就醫可以選在這個方向的醫院或診所；平常休息、睡覺也可以讓頭部朝向這個方向。",act:["適合安排健康檢查或就醫，容易遇到對的醫生","就醫、運動、散步往吉方走","保持規律作息，身體會越來越穩"],hold:["有不舒服不要拖，盡早就醫","避免熬夜、過勞和生冷，多休息","少往凶方長時間停留，這段時間身體需要多留心"]},
 "考試學習":{use:"念書、考試、面試，可以讓書桌或座位朝向這個方向，也可以選在這個方向的地點準備。",act:["適合考試、面試、交報告、報名","書桌或座位朝向吉方，專注力會比較好","考前把重點整理好，運氣會幫你加分"],hold:["先把基礎打穩，不要期待靠運氣","考前少熬夜、多檢查","重要文件多確認一次"]},
 "出行搬遷":{use:"出遠門、旅行、搬家，可以選往這個方向出發；搬家則是新家位在現在住處的這個方向。",act:["適合出遠門、搬家、換環境","出發往吉方，路線最順","路上提早出發、保持彈性"],hold:["能延後就延後，或改選別的日子","必須出門就選吉時段、提早出發、注意安全","搬家前多比較、多確認"]}};

function qmBestPal(chart){
  const ps=[1,2,3,4,6,7,8,9].map(p=>({p,s:qmScore(chart.cells[p],chart)+(BZ_CUR&&BZ_CUR.yong.includes(QM_WX[p])?0.5:0)}));
  ps.sort((a,b)=>b.s-a.s);return{best:ps[0],all:ps,worst:ps.filter(x=>x.s<=-2).sort((a,b)=>a.s-b.s).slice(0,2)};
}
function qmCompassSvg(chart,focalPs,bestP){
  const R1=34,R2=92,cx=100,cy=100,pol=(deg,r)=>{const a=(deg-90)*Math.PI/180;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
  const sec=Object.keys(QM_DEG).map(Number).map(p=>{
    const c=QM_DEG[p],a0=c-22,a1=c+22,sc=qmScore(chart.cells[p],chart),
      [x0,y0]=pol(a0,R2),[x1,y1]=pol(a1,R2),[x2,y2]=pol(a1,R1),[x3,y3]=pol(a0,R1),
      fill=sc>=2?"rgba(76,175,122,.55)":sc<=-2?"rgba(214,102,102,.55)":"rgba(160,140,100,.25)",
      isF=focalPs.includes(p),isB=p===bestP,
      [tx,ty]=pol(c,63),[lx,ly]=pol(c,103);
    return`<path d="M${x0},${y0} A${R2},${R2} 0 0 1 ${x1},${y1} L${x2},${y2} A${R1},${R1} 0 0 0 ${x3},${y3} Z" fill="${fill}" stroke="${isB?"#f3d98a":"rgba(180,150,90,.5)"}" stroke-width="${isB?2.5:1}"/>
      <text x="${tx}" y="${ty-1}" text-anchor="middle" font-size="9" fill="#fff">${chart.cells[p].door}</text>
      <text x="${tx}" y="${ty+9}" text-anchor="middle" font-size="7.5" fill="#e2bf6b">${isB?"★推薦":isF?"問":""}</text>
      <text x="${lx}" y="${ly+3}" text-anchor="middle" font-size="10" fill="#c9b27a">${QM_DIR[p]}</text>`}).join("");
  return`<svg class="qm-compass" viewBox="0 0 200 200" role="img" aria-label="方位圖">${sec}<circle cx="${cx}" cy="${cy}" r="${R1-4}" fill="none" stroke="rgba(180,150,90,.4)"/><text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="9" fill="#e2bf6b">上方＝北</text><text x="${cx}" y="${cy+10}" text-anchor="middle" font-size="8" fill="#aaa">指南針方向</text></svg>`;
}
function qmActionHtml(chart,topicName){
  const sel=QM_TOPICS[topicName],plan=QM_PLAN[topicName],cs=chart.cells;
  const items=sel.focal.filter(f=>f[0]!=="self"&&f[0]!=="fu"),fps=items.map(f=>qmFind(chart,f)).filter(Boolean);
  const bp=qmBestPal(chart),avgPs=fps.length?fps:[chart.tgtPal];
  const avg=avgPs.reduce((a,p)=>a+qmScore(cs[p],chart),0)/avgPs.length;
  const good=avg>=0.5;
  // 推薦方向：先看問的事所在位置，順就用它；不順就改推整盤最好的方向
  const mainP=(fps.length&&good)?fps[0]:(topicName==="整體運勢"&&chart.tgtPal&&qmScore(cs[chart.tgtPal],chart)>=1?chart.tgtPal:bp.best.p);
  const sameAsFocal=fps.includes(mainP);
  const c=cs[mainP],why=[c.door&&`${c.door}（${QM_DOOR_TXT[c.door]}）`,c.god&&`${c.god}（${QM_GOD_TXT[c.god]}）`].filter(Boolean).join("，");
  const elem=qmElemNote(mainP);
  const avoid=bp.worst.map(x=>x.p).filter(p=>p!==mainP);
  const dirMain=QM_DIR[mainP];
  const lead=good?`你問的「${sel.about}」這個時間比較順，最適合的方向是 <b>${dirMain}方</b>。`:`你問的「${sel.about}」這個時間不太順，如果一定要行動，整張盤最好的方向是 <b>${dirMain}方</b>；也可以先等一等再起一次盤。`;
  const scenes=[
    `<li><b>在家裡或辦公室：</b>以房子（或房間）的中心點為準，找「${dirMain}」那一邊的位置，用手機指南針確認，範圍約 ${qmRange(mainP)}。</li>`,
    `<li><b>出門辦事：</b>從你現在所在的地方，往 <b>${dirMain}</b>（指南針約 ${QM_DEG[mainP]}°）的方向走、找地點、約人。</li>`,
    `<li><b>座位與朝向：</b>坐著時盡量面向或靠近 ${dirMain} 邊；睡覺或念書也可以讓頭部或正面朝向這個方向。</li>`,
    `<li><b>${sel.about}怎麼用：</b>${plan.use}</li>`];
  const advList=(good?plan.act:plan.hold).map(t=>`<li>${t}</li>`).join("");
  return`<p>${lead}</p>
    <div class="qm-pick"><div class="qm-pick-d">${dirMain}</div><div><b>${qmPos(chart,mainP)}</b><br><small>${why}${elem?"。"+elem:""}</small></div></div>
    ${qmCompassSvg(chart,fps,mainP)}
    <p class="qm-leg"><small>方位圖：上方是正北，★是最推薦的方向；綠＝吉、紅＝凶；格子裡的字是那個方向的「門」。</small></p>
    <h5>怎麼落實到生活裡</h5><ul class="qm-ul">${scenes.join("")}</ul>
    ${avoid.length?`<p>比較要避開的方向：<b>${avoid.map(p=>`${QM_DIR[p]}方（${cs[p].door}，約 ${QM_DEG[p]}°）`).join("、")}</b>。這些方向不建議長時間停留、約人談事或做重要決定。</p>`:""}
    <h5>${good?"這個時間可以這樣做":"這個時間建議這樣做"}</h5><ul class="qm-ul">${advList}</ul>
    <div class="qm-comp"><button class="ghost" type="button" id="qm-comp-btn" data-deg="${QM_DEG[mainP]}" data-name="${dirMain}">🧭 用手機指南針確認方向</button><p id="qm-comp-out" class="qm-comp-out"></p></div>`;
}
let QM_COMP_ON=false;
function qmCompass(){
  const btn=document.getElementById("qm-comp-btn"),out=document.getElementById("qm-comp-out");if(!btn||!out)return;
  const target=+btn.dataset.deg,name=btn.dataset.name;
  const show=h=>{
    const diff=mod(target-h+180,360)-180,ad=Math.abs(diff);
    out.innerHTML=`你現在面向 <b>${Math.round(h)}°（${qmDirOf(h)}）</b>，目標是 <b>${name}方（約 ${target}°）</b>。`+(ad<=15?`<br>✅ 方向對了，你就是面向${name}方。`:`<br>請往${diff>0?"右":"左"}轉約 <b>${Math.round(ad)}°</b>。`);
  };
  const handler=e=>{let h=e.webkitCompassHeading;if(h==null&&e.alpha!=null&&(e.absolute||e.type==="deviceorientationabsolute"))h=mod(360-e.alpha,360);if(h==null||isNaN(h))return;show(h)};
  const start=()=>{if(QM_COMP_ON)return;QM_COMP_ON=true;window.addEventListener("deviceorientationabsolute",handler,true);window.addEventListener("deviceorientation",handler,true);out.textContent="請把手機平放、慢慢轉動，會顯示目前面向的方向…"};
  try{
    if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
      DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")start();else out.textContent="沒有取得指南針權限，請在瀏覽器設定中允許「動態與方向」。"}).catch(()=>{out.textContent="這個瀏覽器無法使用指南針，請改用手機內建的指南針 App，對照上面的角度。"});
    }else start();
  }catch(e){out.textContent="這個瀏覽器無法使用指南針，請改用手機內建的指南針 App，對照上面的角度。"}
}

// ================= 指定方向：他（或那件事）在你的哪個方向 =================
function qmDirHtml(chart,topicName,dirIdx){
  const sel=QM_TOPICS[topicName],pal=Object.keys(QM_DEG).map(Number).find(p=>QM_DEG[p]===dirIdx*45),c=chart.cells[pal];
  const sc=qmScore(c,chart)+(BZ_CUR&&BZ_CUR.yong.includes(QM_WX[pal])?0.5:0);
  const tier=sc>=3?"great":sc>=1?"good":sc>-1?"mid":sc>-2?"weak":"bad";
  const label={great:"非常順",good:"偏順",mid:"普通",weak:"偏不順",bad:"不順，要避開"}[tier];
  const bp=qmBestPal(chart),isBest=bp.best.p===pal;
  const dirName=QM_DIRNAME[dirIdx],e=[];
  e.push(`<div class="qm-pick"><div class="qm-pick-d">${dirName}</div><div><b>${QM_NAME[pal]}${pal}宮（${dirName}方，約 ${dirIdx*45}°）</b><br>這個方向目前：<b class="qm-v ${tier}">${label}</b>${isBest?"（也是整張盤最好的方向）":""}</div></div>`);
  e.push(`<ul class="qm-ul">${qmCellDesc(c).map(t=>`<li>${t}</li>`).join("")}</ul>`);
  const notes=[];
  if(chart.kongPals.includes(pal))notes.push("這個方向落在「空亡」：事情容易落空、聯絡不上，或結果不如預期，不要期待太高。");
  if(chart.horsePal===pal)notes.push("這個方向有「驛馬」：代表會有移動、動靜，可能要跑一趟，或對方不太固定。");
  if(qmElemNote(pal))notes.push(qmElemNote(pal));
  if(chart.zhifuStar&&c.stars.includes(chart.zhifuStar))notes.push("這裡是「值符」所在，是這個時間最有力量、最被看重的位置。");
  if(notes.length)e.push(`<ul class="qm-ul">${notes.map(t=>`<li>${t}</li>`).join("")}</ul>`);
  const about=sel.about==="整體"?"這件事":`「${sel.about}」`;
  const say={
    great:`對你問的${about}來說，這個方向非常有利。往這邊接觸、見面、談事情、辦事都很容易順，可以主動一點。`,
    good:`對你問的${about}來說，這個方向偏順。可以主動去接觸、約見面或往這邊走，穩穩做就有機會。`,
    mid:`對你問的${about}來說，這個方向不好也不壞，結果要看你自己的準備與態度，不用特別期待，也不用太擔心。`,
    weak:`對你問的${about}來說，這個方向目前阻力比較多，不太順。如果不是非做不可，建議先不要急著往這邊行動，換個時段或日期再看。`,
    bad:`對你問的${about}來說，這個方向目前不順，建議暫時避開：不要現在往這邊去、找人談事情或做重要決定。`}[tier];
  e.push(`<p class="qm-adv">${say}</p>`);
  if(tier==="weak"||tier==="bad")e.push(`<p>如果一定要處理，整張盤目前最順的是 <b>${QM_DIR[bp.best.p]}方（${chart.cells[bp.best.p].door}，約 ${QM_DEG[bp.best.p]}°）</b>，可以改選那個方向，或把見面地點、座位換到那一邊。</p>`);
  else if(!isBest)e.push(`<p>另外，整張盤目前最順的是 <b>${QM_DIR[bp.best.p]}方（${chart.cells[bp.best.p].door}）</b>，如果有選擇，往那邊會更順。</p>`);
  // 依問題的白話意義
  const meaning={"事業工作":"事業上，代表那個方向的公司、主管或機會","財運":"財運上，代表那個方向的客戶、財源或生意","感情":"感情上，代表那個方向的對象，或你們之間的互動","健康":"健康上，代表那個方向的醫療資源，或讓你不舒服的環境","考試學習":"考試學習上，代表那個方向的老師、考場或學習資源","出行搬遷":"出行搬遷上，代表那個方向的目的地或新環境"}[topicName];
  if(meaning)e.push(`<p><small>${meaning}。</small></p>`);
  return e.join("");
}
