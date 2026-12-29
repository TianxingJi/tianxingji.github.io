'use strict';
(()=>{
 const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
 const labels={
  en:{
   pdf:'Graphics (PDF)',skip:'Skip to the experiment',back:'All projects',label:'Interactive graphics',reset:'Reset',play:'Play',pause:'Pause',
   depth:'Growth steps',angle:'Branch angle',season:'Season',spring:'Spring',autumn:'Autumn',snow:'Snow',bare:'Show branches only',mesh:'Wireframe',triangles:n=>n.toLocaleString('en')+' triangles',
   curl:'Swirl strength',field:'View',density:'Smoke',vorticity:'Vorticity',jets:'Feed both jets',
   inkNote:'Blue and orange mark the two sources. The colors mix as the plumes meet.',
   curlNote:'Color shows which way the flow turns. Orange is clockwise and blue is counterclockwise.',
   mine:'My part in the original',how:'In this browser study',count:n=>n.toLocaleString('en')+' segments',
   tree:{
    chapter:'01 / 02   ·   3D L-system',
    intro:'One rule turns a short trunk into a canopy. Change the angle to see how each fork shapes the whole tree.',
    help:'Drag to orbit the tree, or select it and use the arrow keys. Press Space to pause or play.',
    contribution:'I built the 3D L-system interpreter, the transforms that place each branch, and the snow particle effect for our C++ and OpenGL project at Brown.',
    team:'Ikenna Ihenatu worked on toon shading and design. Qingyuan Lin handled depth of field.',
    source:'Toon Tree on GitHub',
    method:'Start with FFX. At every step, each X expands into six shoots. Brackets save a branch point and return to it, so the next shoot grows in a different direction.',
    test:'Hide the leaves and switch from step 2 to 3. The two trunk segments stay in place as the shoots multiply from 36 to 216. Switch on Wireframe to see the triangles in the tree and island. Copy the page address to share your view.',
    evidence:'Read the original C++ interpreter'
   },
   fluid:{
    chapter:'02 / 02   ·   2D smoke',
    intro:'Slide the block across both jets. Watch the smoke split and curl back into the space it leaves behind.',
    help:'Drag or tap to move the block. You can also select the scene and use the arrow keys. Space pauses the flow.',
    contribution:'In our 3D simulator at Brown I implemented movable cubes, the boundary conditions around them, and the clearing of density in vacated cells to prevent ghost trails.',
    team:'3D Stable Fluids was built by our Unstable Fruits team with Xiaoxi Yang, Jue Han and Akash Singirikonda, based on Jos Stam’s Stable Fluids method.',
    source:'3D Stable Fluids on GitHub',
    method:'This smaller 2D model uses a grid of 168 × 112 cells. It tracks velocity at cell faces and carries two dyes through the flow. Each step corrects the velocity to reduce local compression.',
    test:'Pause and move the block. The area it occupied starts clear. Press Play and follow the eddies as they refill the gap. Switch to Vorticity to see the direction of rotation.',
    evidence:'Watch the original 3D simulations'
   }
  },
  zh:{
   pdf:'图形学作品集（英文 PDF）',skip:'跳到互动区',back:'全部作品',label:'交互图形实验',reset:'重置',play:'播放',pause:'暂停',
   depth:'迭代次数',angle:'分枝角度',season:'季节',spring:'春樱',autumn:'秋枫',snow:'冬雪',bare:'只看枝干',mesh:'显示线框',triangles:n=>n.toLocaleString('zh')+' 个三角面',
   curl:'旋涡强度',field:'显示方式',density:'烟雾',vorticity:'涡量',jets:'持续释放烟雾',
   inkNote:'蓝色和橙色分别标记两股烟雾。两股烟相遇时，颜色会混合。',curlNote:'颜色表示局部旋转的方向。橙色为顺时针，蓝色为逆时针。',
   mine:'我在原项目中的工作',how:'这个网页版怎么运作',count:n=>n.toLocaleString('zh')+' 段枝干',
   tree:{
    chapter:'01 / 02   ·   三维 L 系统',
    intro:'从一段树干开始，反复应用同一条规则。试着改变分枝角度，看看一个小变化怎样影响整棵树。',
    help:'拖动旋转视角，也可以点一下画面后用方向键旋转。空格键暂停或播放。',
    contribution:'在布朗大学的 C++ 和 OpenGL 团队项目中，我实现了三维 L 系统解释器、定位每段枝干的矩阵变换，以及飘雪粒子效果。',
    team:'Ikenna Ihenatu 负责卡通渲染与设计，Qingyuan Lin 负责景深效果。',
    source:'查看 Toon Tree 原项目',
    method:'从 FFX 开始，每次迭代会把每个 X 展开成六段新枝。左括号保存当前的位置和方向，右括号回到分叉点，让下一根枝条朝另一个方向生长。',
    test:'勾选「只看枝干」，把迭代次数从 2 改成 3。树干仍有两段，树枝从 36 段增加到 216 段。勾选「显示线框」可以看到树和浮岛的三角面。复制地址栏里的链接，就能分享你选的视角和参数。',
    evidence:'阅读原版 C++ 解释器'
   },
   fluid:{
    chapter:'02 / 02   ·   二维烟雾',
    intro:'把方块移到两股烟雾之间。观察烟雾怎样分流，又怎样卷回方块腾出的空间。',
    help:'点按或拖动可以移动方块。点一下画面后，也可以用方向键移动，按空格键暂停或播放。',
    contribution:'在布朗大学的三维流体模拟项目中，我实现了可移动的立方体和相应的边界条件，并在立方体移开时清除原位置的密度，消除残影。',
    team:'我与 Xiaoxi Yang、Jue Han 和 Akash Singirikonda 组成 Unstable Fruits 团队，基于 Jos Stam 的方法完成了 3D Stable Fluids。',
    source:'查看 3D Stable Fluids 原项目',
    method:'这个简化的二维演示使用 168 × 112 个网格单元。速度记录在单元边界上，两种颜色随流场移动。每一步都会对速度进行修正，减少局部压缩。',
    test:'先暂停，再移开方块。原来的位置会是空的。恢复播放，观察周围的烟怎样重新填满空隙。切到「涡量」可以看到每个旋涡的转向。',
    evidence:'观看团队原版三维演示'
   }
  },
  ja:{
   pdf:'CG作品集（英語PDF）',skip:'デモに移動',back:'作品一覧',label:'インタラクティブCG',reset:'リセット',play:'再生',pause:'一時停止',
   depth:'反復回数',angle:'枝分かれの角度',season:'季節',spring:'桜',autumn:'紅葉',snow:'雪',bare:'幹と枝だけを表示',mesh:'ワイヤーフレーム',triangles:n=>'三角形 '+n.toLocaleString('ja')+' 枚',
   curl:'渦の強さ',field:'表示',density:'煙',vorticity:'渦度',jets:'煙を出し続ける',
   inkNote:'青とオレンジは煙の発生源を示します。二つの流れが合流すると色が混ざります。',curlNote:'色は回転の向きを表します。オレンジは時計回り、青は反時計回りです。',
   mine:'チーム開発での担当',how:'ブラウザ版の仕組み',count:n=>'枝と幹 '+n.toLocaleString('ja')+' 本',
   tree:{
    chapter:'01 / 02   ·   3D Lシステム',
    intro:'一つの規則を繰り返して木を育てます。枝分かれの角度を少し変えると、木全体の形はどう変わるでしょうか。',
    help:'ドラッグで視点を回転できます。画面を選択すると矢印キーで回転、スペースキーで一時停止と再生ができます。',
    contribution:'ブラウン大学でのチーム開発では、3D Lシステムのインタプリタ、枝を配置するための行列変換、パーティクルによる雪の表現をC++とOpenGLで実装しました。',
    team:'トゥーンシェーディングとデザインはIkenna Ihenatu、被写界深度の表現はQingyuan Linが担当しました。',
    source:'Toon Treeのリポジトリ',
    method:'初期の文字列はFFXです。反復のたびに各Xが6本の枝に展開されます。左の角括弧で現在の位置と向きを保存し、右の角括弧で分岐点に戻ります。',
    test:'「幹と枝だけを表示」にして反復回数を2から3に変えると、幹を構成する2つの部分はそのままで、枝は36本から216本に増えます。「ワイヤーフレーム」を選ぶと木と浮島の三角形を確認できます。ページのURLで視点や設定を共有できます。',
    evidence:'元のC++実装を見る'
   },
   fluid:{
    chapter:'02 / 02   ·   2D流体',
    intro:'二つの煙の流れを横切るようにブロックを動かしてみてください。煙が左右に分かれ、空いた場所に渦を巻きながら戻ってきます。',
    help:'タップやドラッグでブロックを移動できます。画面を選択すると矢印キーで移動、スペースキーで一時停止と再生ができます。',
    contribution:'ブラウン大学の3D流体シミュレーションでは、動かせる立方体と境界条件を実装しました。移動前の領域に残る密度を消去し、残像を防ぎました。',
    team:'Unstable Fruitsのメンバーとして、Xiaoxi Yang、Jue Han、Akash Singirikondaと共に、Jos Stamの手法に基づく3D Stable Fluidsを制作しました。',
    source:'3D Stable Fluidsのリポジトリ',
    method:'このブラウザ版は168 × 112の格子で動く2Dモデルです。セルの境界に速度を記録し、流れに沿って2色の煙を移動させます。各ステップで速度を補正し、局所的な圧縮を抑えます。',
    test:'一時停止してブロックを動かすと、元の位置が空白になります。再生すると周囲から煙が流れ込みます。「渦度」に切り替えると回転の向きが分かります。',
    evidence:'元の3Dデモを見る'
   }
  }
 };
 const query=new URLSearchParams(location.search);
 const key=query.get('scene')==='fluid'?'fluid':'tree',tree=key==='tree';
 let lang=['en','zh','ja'].includes(query.get('lang'))?query.get('lang'):'en';
 const canvas=$('display'),ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
 const overlay=$('weather'),air=overlay.getContext('2d');
 const skyMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const offscreen=document.createElement('canvas'),paint=offscreen.getContext('2d',{alpha:false});
 const state=tree?null:Flow.create(112);
 const cap=(x,a,b)=>Math.max(a,Math.min(x,b));
 let running=!skyMotion.matches,visible=true,started=false;
 let yaw=1.62,tilt=.12,season='ember',view='ink',weatherTime=0,model=null;
 let tick=0,previous=0,redraw=0,detail=0,dirty=true,gesture=null,packed;
 $('treeTools').hidden=!tree;$('fluidTools').hidden=tree;
 const title=tree?'Toon Tree':'Unstable Fluids';
 $('title').textContent=title;document.title=title+' · Tianxing Ji';
 if(!tree){
   $('poster').src='unstable-fluids.webp';
   $('repo').href='https://github.com/TianxingJi/3D-Stable-Fluids';
   $('evidence').href=$('repo').href+'#examples';
 }
 // Only accept known choices and finite, bounded numeric settings.
 function setting(k,def,lo,hi,integer=false){
   const a=query.get(k);
   if(a==null||a.length>20||! /^-?\d+(?:\.\d+)?$/.test(a))return def;
   const n=Number(a);
   return n>=lo&&n<=hi&&(!integer||Number.isInteger(n))?n:def;
 }
 if(tree){
   yaw=setting('yaw',1.62,-6.284,6.284);
   tilt=setting('tilt',.12,-.24,.74);
   $('depth').value=setting('step',3,1,4,true);
   $('angle').value=setting('angle',41,17,58,true);
   $('bare').checked=query.get('bare')==='1';
   $('mesh').checked=query.get('mesh')==='1';
   if(['bloom','ember','frost'].includes(query.get('season')))season=query.get('season');
 }else{
   $('curl').value=setting('curl',57,0,100,true);
   $('jets').checked=query.get('jets')!=='0';
   view=query.get('view')==='curl'?'curl':'ink';
 }
 function shareState(){
   const u=new URL(location.href);
   const set=(k,val,def)=>val===def?u.searchParams.delete(k):u.searchParams.set(k,val);
   if(tree){
     set('mesh',+$('mesh').checked,0);set('bare',+$('bare').checked,0);
     set('step',+$('depth').value,3);set('angle',+$('angle').value,41);set('season',season,'ember');
     set('yaw',+((yaw%(2*Math.PI)).toFixed(3)),1.62);set('tilt',+tilt.toFixed(3),.12);
   }else{
     set('view',view,'ink');set('curl',+$('curl').value,57);set('jets',+$('jets').checked,1);
   }
   if(u.href!==location.href)try{history.replaceState(null,'',u)}catch{}
 }
 function meter(){
   if(!tree){$('meter').textContent=state.w+' × '+state.h;return}
   $('meter').textContent=$('mesh').checked&&model?labels[lang].triangles(model.faces.length):labels[lang].count(model?model.count:218);
 }
 function playback(){
   $('playIcon').setAttribute('d',running?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 4 19 12 6 20Z');
   $('play').querySelector('span').textContent=labels[lang][running?'pause':'play'];
 }
 function translate(){
   document.documentElement.lang=lang==='zh'?'zh-CN':lang;
   for(const el of all('[data-label]')){
     const k=el.dataset.label;
     if(k==='motion'||k==='fieldNote')continue;
     el.textContent=labels[lang][key][k]||labels[lang][k];
   }
   for(const el of all('[data-lang]'))el.setAttribute('aria-pressed',el.dataset.lang===lang);
   for(const el of all('[data-scene]')){
     el.href='graphics.html?scene='+el.dataset.scene+'&lang='+lang;
     if(el.dataset.scene===key)el.setAttribute('aria-current','page');
     else el.removeAttribute('aria-current');
   }
   for(const a of all('[data-home]'))a.href='./?lang='+lang;
   for(const a of all('[data-work]'))a.href='./?lang='+lang+'#'+(tree?'toon-tree':'unstable-fluids');
   options();meter();playback();
 }
 function options(){
   $('window').classList.toggle('mesh',tree&&$('mesh').checked);
   $('depthOut').textContent=$('depth').value;
   $('angleOut').textContent=$('angle').value+'°';
   $('curlOut').textContent=$('curl').value+'%';
   for(const m of all('[data-season]'))m.setAttribute('aria-pressed',m.dataset.season===season);
   for(const m of all('[data-view]'))m.setAttribute('aria-pressed',m.dataset.view===view);
   document.querySelector('.fieldNote').textContent=labels[lang][view+'Note'];
 }
 function size(can,w){
   w=Math.max(3,Math.round(w/3)*3);
   if(can.width!==w){can.width=w;can.height=w*2/3}
 }
 function weather(){
   air.clearRect(0,0,overlay.width,overlay.height);
   if(season!=='frost'&&$('bare').checked)return;
   Grove.particles(air,overlay.width,overlay.height,season,weatherTime);
 }
 function draw(draft=false){
   if(!started)return;
   const target=canvas.clientWidth*Math.min(window.devicePixelRatio||1,2);
   size(canvas,tree?Math.min(draft?549:1485,target):Math.min(1152,target));
   if(tree){
     if(dirty||!model){
       model=Grove.build({season,angle:+$('angle').value,depth:+$('depth').value,leaf:!$('bare').checked});
       dirty=false;meter();
     }
     Grove.paint(ctx,model,{yaw,tilt,atmosphere:false,wire:$('mesh').checked});
     size(overlay,Math.min(960,target));weather();
   }else{
     size(offscreen,Math.min(504,canvas.width));
     Flow.dye(paint,state,view);
     ctx.imageSmoothingEnabled=true;
     ctx.drawImage(offscreen,0,0,canvas.width,canvas.height);
     Flow.obstacle(ctx,state,!!gesture);
   }
   $('poster').hidden=true;
 }
 function request(draft=false){
   if(!started)return;
   if(redraw)cancelAnimationFrame(redraw);
   clearTimeout(detail);
   redraw=requestAnimationFrame(()=>{
     redraw=0;draw(draft);
     if(tree&&draft)detail=setTimeout(()=>request(),147);
   });
 }
 function animate(now){
   tick=0;
   if(!running||!visible||document.hidden||!started)return;
   const delta=now-previous;
   if(delta>=(tree?49:47)){
     previous=now;
     if(tree){
       weatherTime+=Math.min(delta,95)*.001;weather();
     }else{
       state.step({swirl:+$('curl').value*.005,source:$('jets').checked});draw();
     }
   }
   tick=requestAnimationFrame(animate);
 }
 function wake(){
   if(tick)cancelAnimationFrame(tick);
   tick=0;
   if(running&&visible&&!document.hidden&&started){
     previous=performance.now();tick=requestAnimationFrame(animate);
   }
 }
 function play(flag){
   running=flag;playback();wake();
 }
 function restore(){
   if(tree)return;
   if(packed)state.restore(packed,88);
   else{state.reset();state.step();state.step()}
 }
 function reset(){
   $('depth').value=3;$('angle').value=41;$('bare').checked=false;$('mesh').checked=false;
   $('curl').value=57;$('jets').checked=true;
   view='ink';season='ember';yaw=1.62;tilt=.12;weatherTime=0;dirty=true;
   restore();options();shareState();request();wake();
 }
 for(const el of all('[data-lang]'))el.onclick=()=>{
   lang=el.dataset.lang;translate();
   const u=new URL(location.href);u.searchParams.set('lang',lang);
   try{history.replaceState(null,'',u)}catch{}
 };
 for(const el of all('[data-season]'))el.onclick=()=>{
   season=el.dataset.season;dirty=true;options();shareState();request();
 };
 for(const el of all('[data-view]'))el.onclick=()=>{
   view=el.dataset.view;options();shareState();request();
 };
 for(const id of ['angle','depth','bare'])$(id).oninput=()=>{
   dirty=true;options();request(id==='angle');
 };
 $('mesh').oninput=()=>{options();meter();request()};
 for(const id of ['angle','depth','bare','mesh','curl','jets'])$(id).onchange=shareState;
 $('curl').oninput=options;
 $('reset').onclick=reset;$('play').onclick=()=>play(!running);
 function pointer(e){
   const box=canvas.getBoundingClientRect();
   return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height];
 }
 function orbit(dx,dy){
   yaw-=dx*5;tilt=cap(tilt+dy*1.7,-.24,.74);
   request(true);
 }
 canvas.onpointerdown=e=>{
   if(!started||gesture||e.button!==0)return;
   canvas.setPointerCapture(e.pointerId);
   const [x,y]=pointer(e);gesture={id:e.pointerId,x,y};
   if(!tree){state.move(x,y);request()}
 };
 canvas.onpointermove=e=>{
   if(!gesture||e.pointerId!==gesture.id)return;
   const [x,y]=pointer(e);
   if(tree)orbit(x-gesture.x,y-gesture.y);
   else{state.move(x,y);request()}
   gesture.x=x;gesture.y=y;
 };
 canvas.onlostpointercapture=e=>{
   if(gesture&&e.pointerId===gesture.id){gesture=null;if(tree)shareState();request()}
 };
 canvas.onkeyup=e=>{if(tree&&e.key.startsWith('Arrow'))shareState()};
 canvas.onkeydown=e=>{
   if(e.key===' '){e.preventDefault();play(!running);return}
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(!dir)return;
   e.preventDefault();
   if(tree)orbit(dir[0]*.037,dir[1]*.065);
   else{
     const d=e.shiftKey?10:4;
     state.move((state.x+d*dir[0])/state.w,(state.y+d*dir[1])/state.h);
     request();
   }
 };
 document.addEventListener('visibilitychange',wake);
 window.addEventListener('pagehide',()=>{visible=false;wake()});
 window.addEventListener('pageshow',()=>{visible=canvas.getBoundingClientRect().bottom>0;wake()});
 skyMotion.addEventListener?.('change',e=>{if(e.matches)play(false)});
 if(window.IntersectionObserver){
   new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(canvas);
 }
 if(window.ResizeObserver)new ResizeObserver(()=>request()).observe($('window'));
 else window.addEventListener('resize',()=>request());
 translate();
 async function init(){
   if(!tree){
     if(location.protocol!=='file:')try{
       const signal=AbortSignal.timeout?.(1750);
       const response=await fetch('plume.bin',{signal});
       if(response.ok){
         const data=new Uint8Array(await response.arrayBuffer());
         if(data.length===state.w*state.h*4)packed=data;
       }
     }catch{}
     restore();
   }
   started=true;draw();wake();
 }
 init();
})();
