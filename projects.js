'use strict';
const translations={
 en:{
  shapes:['Trefoil','Wave','Quatrefoil'],rotate:'3D curve. Drag or use the arrow keys to rotate.',prev:'Previous shape',next:'Next shape',box:'Open the quote calculator',invite:'Open the invitation generator',back:'Back to top',resetWeight:'Reset to 25 grams',alt:'珍惜',distance:n=>n+' steps',blocked:'No route',grid:'Pathfinding demo. Move with arrow keys and press Space to change a tile.',row:'Row',col:'Column',wall:'Wall',free:'Open',start:'Start',end:'Goal',title:'Tianxing Ji — Software developer in Osaka'
 },
 zh:{
  skip:'跳到作品',work:'作品',about:'关于我',place:'日本 · 大阪',role:'软件开发者',intro:'我把日常工作里反复要做的事，做成好用的网页工具。我也喜欢写游戏、做模拟，探索计算机图形学。',select:'看我的作品',drag:'拖动旋转',shapes:['三叶结','波浪环','四叶环'],rotate:'三维曲线。拖动或按方向键旋转。',prev:'上一个形状',next:'下一个形状',
  selected:'精选作品',all:'全部',apps:'网页应用',data:'数据',graphics:'图形',pack:'包装设计',boxes:'500 个包装盒',qTitle:'包装报价计算器',qText:'为什么订 500 个纸盒比 499 个还便宜？改一下数量，看看整单折扣怎么算，再生成可打印的报价单。',tryQuote:'试用报价器',box:'打开包装报价器',
  stationery:'邀请函工作室',iTitle:'批量生成邀请函',iText:'粘贴一份示例名单，最多一次导出 30 张邀请函。每个文件都有序号，同名来宾的图片也不会相互覆盖。',tryInvite:'做一张邀请函',invite:'打开邀请函生成器',
  pTitle:'包裹重量核对',pText:'实测重量和预期重量相差多少才值得复称？调整允许的误差，看看哪些记录需要检查。',tol:'允许误差',resetWeight:'恢复到 25 克',toReview:'条待复查，共 120 条',good:'条正常',bad:'条数据异常',over:'条待复称',pNote:'使用 AI 辅助制作的模拟数据案例。净重不含包装。',readNote:'查看英文分析（PDF）',
  flash:'卡片预览',flip:'翻面',sText:'我为英语学员开发了这款邀请制应用，方便他们离线复习共享卡组。我用 6 份 Anki 卡组、共 17,426 张卡片验证了媒体导入。',notes:'工作原理',studyDetail:'老师通过浏览器分享卡组。学员可以离线复习，联网后再同步进度。我在 Chromium 和 WebKit 上测试了离线重开和进度保留。',
  routeTitle:'路径搜索',tap:'点击格子添加或移除障碍',reset:'重置',distance:n=>n+' 步',blocked:'无可用路径',grid:'寻路演示。按方向键移动，空格键切换障碍。',row:'行',col:'列',wall:'障碍',free:'空地',start:'起点',end:'终点',eTitle:'可复用的 2D 游戏引擎',eText:'在布朗大学，我为游戏原型编写了移动、碰撞和寻路组件。上面的网页演示可以让你试试 A* 算法如何绕开障碍。',source:'查看 Java 源码',
  bio:'我是一名住在大阪的软件开发者，拥有布朗大学计算机科学硕士学位。在校期间，我研究了以程序化方法和神经网络生成三维形状。',bio2:'我用 Python、JavaScript、C++ 和 Java 开发，关注大阪的开发岗位以及在日本可远程参与的项目。',portfolio:'英文作品集（PDF）',fluids:'三维流体模拟',connect:'项目合作',pageSrc:'网站源码',back:'回到顶部',title:'Tianxing Ji · 大阪软件开发者'
 },
 ja:{
  skip:'制作実績へ',work:'制作実績',about:'プロフィール',place:'大阪、日本',role:'ソフトウェアエンジニア',intro:'見積もりや招待状の作成など、日々の作業を楽にするWebツールを開発しています。ゲーム制作やシミュレーションを通じて、CGの研究にも取り組んできました。',select:'作品を見る',drag:'ドラッグで回転',shapes:['三葉結び目','波形の輪','四つ葉の輪'],rotate:'立体曲線。ドラッグまたは矢印キーで回転します。',prev:'前の形',next:'次の形',
  selected:'主な制作実績',all:'すべて',apps:'Webアプリ',data:'データ',graphics:'CG',pack:'パッケージ',boxes:'箱 500 個',qTitle:'梱包箱の見積もりツール',qText:'箱を499個より500個注文する方が安くなる理由は？ 数量に応じた一括割引を確認し、内訳付きの見積書を印刷できます。',tryQuote:'見積もりを試す',box:'見積もりツールを開く',
  stationery:'招待状スタジオ',iTitle:'招待状の一括作成',iText:'サンプル名簿を貼り付けると、最大30名分の招待状をまとめて出力できます。連番が付くため、同姓同名でも別のファイルとして保存できます。',tryInvite:'招待状を作る',invite:'招待状ツールを開く',
  pTitle:'荷物の重量チェック',pText:'実測値が想定重量からどれくらいずれたら再計量が必要でしょうか。許容差を変えて、要確認の件数を比べてみてください。',tol:'許容差',resetWeight:'25グラムに戻す',toReview:'件が要確認（全120件）',good:'件は正常',bad:'件はデータ不備',over:'件は再計量',pNote:'AIを活用した架空データの例です。梱包材の重さは含みません。',readNote:'分析資料を見る（英語版PDF）',
  flash:'単語カードの例',flip:'裏返す',sText:'英語の受講生が共有教材をオフラインで復習できる招待制アプリです。6個のAnkiパッケージ、計17,426枚のカードでメディアの取り込みを検証しました。',notes:'仕組みを見る',studyDetail:'講師がブラウザ上で教材を共有し、学習者はオフラインで復習した後に進捗を同期します。ChromiumとWebKitで、オフラインでの再起動と進捗の保持をテストしました。',
  routeTitle:'経路探索',tap:'マスを押して壁を追加・削除',reset:'リセット',distance:n=>n+' 歩',blocked:'経路なし',grid:'経路探索デモ。矢印キーで移動し、スペースで壁を切り替えます。',row:'行',col:'列',wall:'壁',free:'空き',start:'スタート',end:'ゴール',eTitle:'再利用可能な2Dゲームエンジン',eText:'ブラウン大学でゲーム制作に使う移動、衝突判定、経路探索の機能を開発しました。上の図では、A*アルゴリズムが障害物を避ける様子を試せます。',source:'Javaのコードを見る',
  bio:'大阪在住のソフトウェアエンジニアです。米国ブラウン大学でコンピュータサイエンスの修士号を取得し、手続き型の手法やニューラルネットワークを使った3D形状生成を研究しました。',bio2:'主にPython、JavaScript、C++、Javaを使っています。大阪での勤務や、日本国内からフルリモートで参加できる開発案件に関心があります。',portfolio:'作品集（英語版PDF）',fluids:'3D流体シミュレーション',connect:'プロジェクトのご相談',pageSrc:'サイトのソース',back:'ページ上部へ',title:'Tianxing Ji｜大阪のソフトウェアエンジニア'
 }
};
translations.zh.attribution='前三项是 AI 辅助制作的演示，使用虚构数据。StudyChick 是我的个人项目，游戏引擎是我在布朗大学的课程作品。';
translations.ja.attribution='最初の3件はAIを活用した架空データによるデモです。StudyChickは個人で開発し、ゲームエンジンはブラウン大学の授業で制作しました。';
const $=id=>document.getElementById(id), all=sel=>Array.from(document.querySelectorAll(sel));
const nodes=all('[data-i]');for(const el of nodes)translations.en[el.dataset.i]=el.textContent;
const languages=['en','ja','zh'];
const requestedLanguage=new URLSearchParams(location.search).get('lang');
let lang=languages.includes(requestedLanguage)?requestedLanguage:'en';
const t=key=>translations[lang][key]??translations.en[key];
function applyLocale(){
 document.documentElement.lang=lang==='zh'?'zh-CN':lang;
 document.title=t('title');
 for(const el of nodes)el.textContent=t(el.dataset.i);
 for(const el of all('[data-lang]'))el.setAttribute('aria-pressed',el.dataset.lang===lang);
 for(const el of all('a.openApp'))el.href=el.getAttribute('href').split('?')[0]+'?lang='+lang;
 for(const [s,k] of Object.entries({'#sculpture':'rotate','#prevShape':'prev','#nextShape':'next','a.pricing':'box','a.invitations':'invite','#resetTolerance':'resetWeight','#board':'grid','.topLink':'back'}))document.querySelector(s).setAttribute('aria-label',t(k));
 showFormName();displayCard();route();
}
for(const button of all('[data-lang]'))button.onclick=()=>{
 lang=button.dataset.lang;applyLocale();
 const url=new URL(location.href);if(lang!=='en')url.searchParams.set('lang',lang);else url.searchParams.delete('lang');
 try{history.replaceState(null,'',url)}catch{}
};
for(const b of all('[data-filter]'))b.onclick=()=>{
 const key=b.dataset.filter;
 for(const item of all('[data-group]'))item.hidden=key!=='all'&&item.dataset.group!==key;
 for(const option of all('[data-filter]'))option.setAttribute('aria-pressed',option===b);
};
/* Redraw only when the user changes a control or the figure changes size. */
const canvas=$('sculpture'),context=canvas.getContext('2d');
const poses=[[-.25,.28,.34],[.54,-.67,-.27],[.14,.73,.35]];
let shapeIndex=0,[yaw,pitch,roll]=poses[0],pending=0,drag=null;
function showFormName(){
 $('shapeName').textContent=t('shapes')[shapeIndex];
 $('shapeN').textContent='0'+(shapeIndex+1)+' / 03';
}
function paint(quick=false){
 if(pending)cancelAnimationFrame(pending);
 pending=requestAnimationFrame(()=>{
  pending=0;
  const rect=canvas.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const f=quick?Math.min(.86,395/rect.width):Math.min(2.35,1060/rect.width,Math.max(1.6,devicePixelRatio));
  const w=Math.round(rect.width*f),h=Math.round(rect.height*f);
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  drawForm(context,shapeIndex,yaw,pitch,roll,quick);
 })
}
function changeShape(step){shapeIndex=(shapeIndex+step+3)%3;[yaw,pitch,roll]=poses[shapeIndex];showFormName();paint()}
$('prevShape').onclick=()=>changeShape(-1);$('nextShape').onclick=()=>changeShape(1);
canvas.addEventListener('pointerdown',ev=>{
 if(!ev.isPrimary||ev.button!==0)return;
 drag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,a:yaw,b:pitch};
 canvas.setPointerCapture(ev.pointerId)
});
canvas.addEventListener('pointermove',ev=>{
 if(!drag||ev.pointerId!==drag.id)return;
 yaw=drag.a+(ev.clientX-drag.x)*.009;
 pitch=drag.b+(ev.clientY-drag.y)*.009;paint(true)
});
canvas.addEventListener('lostpointercapture',()=>{drag=null;paint()});
canvas.onkeydown=ev=>{
 const delta={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]}[ev.key];
 if(!delta)return;ev.preventDefault();yaw+=delta[0];pitch+=delta[1];paint()
};
if('ResizeObserver' in window)new ResizeObserver(()=>paint()).observe(canvas);else window.addEventListener('resize',()=>paint());
paint();
/* Net mass minus expected mass for each synthetic scan. null means the record
   must be corrected first. Data and order match the independent spreadsheet. */
const differences=[4,-2,25,5,null,-25,6,26,null,7,null,-5,8,2,-4,9,3,-3,-26,4,-2,-8,5,-1,-7,null,0,-6,7,1,160,8,2,-4,9,3,-3,-9,4,-2,-8,5,-1,-7,null,0,-6,7,1,-5,8,2,-4,9,3,-3,-9,4,-2,-8,5,-1,-105,6,0,-6,7,1,-5,8,2,-4,9,3,-3,-9,null,-2,-8,5,-1,-7,6,0,-6,7,1,-5,8,2,-4,null,3,-63,-9,4,-2,-8,5,-1,-7,6,0,-6,7,1,-5,8,2,-4,9,3,-3,-9,4,-2,-8,5,33,-7];
const tiles=differences.map(()=>{const tile=document.createElement('i');$('cells').append(tile);return tile});
function updateMass(){
 const limit=Number($('tolerance').value);let issues=0,count=0;
 differences.forEach((mass,i)=>{
  const invalid=mass===null,over=!invalid&&Math.abs(mass)>limit;
  tiles[i].className=invalid?'issue':over?'over':'';
  issues+=Number(invalid);count+=Number(over)
 });
 $('weight').textContent='±'+limit+' g';
 $('tolerance').setAttribute('aria-valuetext','±'+limit+' g');
 $('review').textContent=issues+count;
 $('goodN').textContent=tiles.length-issues-count;$('dataN').textContent=issues;$('overN').textContent=count
}
$('tolerance').oninput=updateMass;
$('resetTolerance').onclick=()=>{$('tolerance').value=25;updateMass()};
updateMass();
let flipped=false;
function displayCard(){
 const back=lang==='ja'?['日本語','もう一度訪れる']:lang==='zh'?['中文','再次访问']:['EN','visit again'];
 const [label,word]=flipped?back:['EN','revisit'];
 $('cardL').textContent=label;$('cardWord').textContent=word;
 $('cardWord').style.fontSize=flipped&&lang==='ja'?'6.2cqw':'';
 $('flipCard').setAttribute('aria-pressed',flipped)
}
$('flipCard').onclick=()=>{flipped=!flipped;displayCard()};
$('studyDetail').onclick=()=>{
 const hidden=$('detail').hidden=!$('detail').hidden;
 $('studyDetail').setAttribute('aria-expanded',!hidden);
 document.querySelector('.toggleMark').textContent=hidden?'+':'−'
};
/* A* with unit cost, Manhattan heuristic and four-way movement. */
const cols=13,rows=7,from=cols*5+1,to=cols+11;
const initialWalls=[2,3,8,16,21,29,32,34,37,40,42,45,50,58,60,61,62,68,69,71,77,84,88];
const walls=new Set(initialWalls),buttons=[];
function dist(p,q){return Math.abs(p%cols-q%cols)+Math.abs(Math.floor(p/cols)-Math.floor(q/cols))}
function search(grid,start,end){
 const open=new Set([start]),cost={[start]:0},parents={};
 while(open.size){
  let current=null,best=Infinity;
  for(const p of open){const score=cost[p]+dist(p,end);if(score<best){current=p;best=score}}
  if(current===end){
    const path=[end];while(path[0]!==start)path.unshift(parents[path[0]]);
    return path
  }
  open.delete(current);
  for(const p of [current+1,current-cols,current-1,current+cols]){
    if(p<0||p>=cols*rows||dist(p,current)!==1||grid.has(p))continue;
    const next=cost[current]+1;
    if(next>=(cost[p]??Infinity))continue;
    parents[p]=current;cost[p]=next;open.add(p)
  }
 }
 return []
}
function route(){
 const path=search(walls,from,to);
 buttons.forEach((b,i)=>{
  const start=from===i,end=to===i,solid=walls.has(i);
  b.className=start?'point':end?'point goal':solid?'block':path.includes(i)?'path':'';
  b.setAttribute('aria-label',t('row')+' '+(1+Math.floor(i/cols))+' · '+t('col')+' '+(1+i%cols)+' · '+t(start?'start':end?'end':solid?'wall':'free'));
  if(!start&&!end)b.setAttribute('aria-pressed',solid);
 });
 $('steps').textContent=path.length?t('distance')(path.length-1):t('blocked')
}
for(let i=0;i<cols*rows;i++){
 const b=document.createElement('button');
 b.type='button';b.tabIndex=i===0?0:-1;
 if(i===from||i===to){b.textContent=i===from?'A':'B';b.setAttribute('aria-disabled','true')}
 else b.onclick=()=>{if(walls.has(i))walls.delete(i);else walls.add(i);route()};
 b.onfocus=()=>buttons.forEach(x=>x.tabIndex=x===b?0:-1);
 b.onkeydown=event=>{
  const step={ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1}[event.key];
  if(!step)return;event.preventDefault();const next=i+step;
  if(buttons[next]&&dist(i,next)===1)buttons[next].focus({preventScroll:true})
 };
 buttons.push(b);$('board').append(b);
}
$('routeReset').onclick=()=>{walls.clear();for(const w of initialWalls)walls.add(w);route()};
applyLocale();
