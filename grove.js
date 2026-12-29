/* Toon Tree, browser study. Original L-system grammar from the C++ team project:
   github.com/TianxingJi/Toon-Tree/blob/main/src/realtime.cpp
   This edition uses a seeded, tapered turtle and a tiny orthographic rasterizer. */
const Grove=(()=>{
  'use strict';
  const {sin,cos,PI,min,max,sqrt,abs,hypot,floor,ceil}=Math,TAU=2*PI;
  const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];
  const sub=(a,b)=>add(a,b,-1),mul=(a,s)=>[s*a[0],s*a[1],s*a[2]];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/(hypot(...a)||1)),Y=[0,1,0];
  const rotate=(v,k,t)=>add(add(mul(v,cos(t)),cross(k,v),sin(t)),k,dot(k,v)*(1-cos(t)));
  function seed(n){return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
  const rgb=v=>[(v>>16)&255,(v>>8)&255,v&255],mix=(a,b,t)=>add(mul(a,1-t),b,t);
  const palettes={
    bloom:{sky:['#74b5dc','#f7e0cc','#e7cbcb'],hills:['#adbed0','#849dbf'], sun:'#fff2cd',
      leaves:[0xffccd3,0xf497af,0xff9eb2,0xe77c9a,0xffded7],low:0x923b68, bark:0x814859,
      top:0xafd87f,rim:0x66997f,stone:0x555077,grass:0x699361,flower:0xfff6d0},
    ember:{sky:['#70bbd8','#fff0ce','#f0cab4'],hills:['#b4cbcb','#84abb7'],sun:'#fff5cb',
      leaves:[0xff7942,0xffaa2d,0xff5240,0xf44631,0xf9631c,0xffbd44],low:0x9b2534,bark:0x784243,
      top:0xd1ce6f,rim:0x808d56,stone:0x57455d,grass:0x958236,flower:0xfff0b3},
    frost:{sky:['#345995','#a7cfe7','#bdd3ef'],hills:['#7c9fcf','#658ab6'],sun:'#f3fafc',
      leaves:[0xd5ecff,0xa4d9fc,0xf8ffff,0xcce8f7],low:0x3477bb,bark:0x775569,
      top:0xf9ffff,rim:0x7299cd,stone:0x3f4474,grass:0x597eb2,flower:0xf66742}
  };
  const rules=['X[-&<X][<++&X]||X[--&>X][+&X]','X[-&<XL][<++&XL]||X[--&>XL][+&XL]'];
  function grow({depth=3,angle=41,leaf=true}={}){
    const G=seed(41),rnd=()=>G()-.5;
    let word='FFX',delta=angle*PI/180;
    for(let i=0;i<depth;i++)word=word.replaceAll('X',rules[+leaf]);
    const branches=[],clusters=[],stack=[];
    let p=[0,0,0],u=Y,r=[1,0,0],f=[0,0,1],width=.29;
    const roll=t=>{f=unit(rotate(f,u,t));r=unit(cross(u,f))};
    for(const token of word){
      const level=stack.length;
      switch(token){
        case '[':stack.push({p,u,r,f,width});width=max(.013,width*.67);break;
        case ']':({p,u,r,f,width}=stack.pop());break;
        case '|':roll(PI);break;
        case '&':case '^':roll(token==='&'?-delta:delta);break;
        case '+':case '-':
          u=unit(rotate(u,f,token==='+'?delta:-delta));r=unit(cross(u,f));break;
        case '<':case '>':
          u=unit(rotate(u,r,token==='<'?-delta:delta));f=unit(cross(r,u));break;
        case 'F':case 'X':{
          // Bend gently toward the sky, using the same seed at each rebuild.
          const main=level===0,trunk=token==='F';
          u=unit(add(add(add(u,Y,main?.18:.12),r,rnd()*.22),f,rnd()*.2));
          r=unit(cross(u,f));f=cross(r,u);
          const step=(trunk?.66:main?(.38*2**(3-depth)):(depth===4?.36:.55)*.77**level)*(.96+rnd()*.25);
          const q=add(p,u,step),s=max(.013,width*(trunk?.79:main?.84:.74));
          branches.push([p,q,width,s]);p=q;width=s;
          roll(main?.53:.38);
          break;
        }
        case 'L':{
          const s=(.32+.39*G())*(depth===4?.7:1)*(.94**level);
          const end=add(p,u,.115*.78**level);
          clusters.push({p:end,s,level});break;
        }
      }
    }
    // Spread the crown so stacked lateral shoots are visible at phone scale.
    const spread=new Set(branches.flatMap(b=>b.slice(0,2)).concat(clusters.map(a=>a.p)));
    for(const pt of spread){
      const y=pt[1];
      pt[0]*=1+min(1,y/2)*.79;pt[2]*=1+min(1,y/2)*.79;
      if(y>1.4)pt[1]=1.4+Math.pow(y-1.4,.84)*1.03;
    }
    return {branches,clusters,word};
  }
  function build(opts={}){
    let {season='ember',depth=3,leaf=true}=opts;
    let R=seed(76);
    const P=palettes[season],pick=a=>a[floor(R()*a.length)],C=v=>rgb(v);
    const faces=[],sun=unit([-.64,1,.44]);
    const facet=(a,b,c,col,center,soft=.25)=>{
      let normal=unit(cross(sub(b,a),sub(c,a)));
      if(center&&dot(normal,sub(a,center))<0)normal=mul(normal,-1);
      const light=dot(normal,sun);
      const val=.85+.21*normal[1]+.075*light+(light>.58?.11:light>0?.025:-.075);
      const color=mix(mul(col,val),[70,58,109],(.9-val)*soft*.52);
      faces.push([a,b,c,color]);
    };
    function connect(A,B,col,mid,variation=.03){
      for(let i=0;i<A.length;i++){
        const j=(i+1)%A.length,shade=mul(col,1+(R()-.5)*variation);
        facet(A[i],A[j],B[i],shade,mid);
        facet(B[i],A[j],B[j],shade,mid);
      }
    }
    function shoot(a,b,s,t,col,k=6){
      const axis=unit(sub(b,a)),tang=unit(cross(axis,abs(axis[1])>.8?[0,0,1]:Y)),bi=cross(axis,tang);
      const circle=(p,r)=>Array.from({length:k},(_,i)=>add(add(p,tang,cos(i*TAU/k)*r),bi,sin(i*TAU/k)*r));
      const A=circle(add(a,axis,-.31*s),s),B=circle(add(b,axis,.31*t),t);
      connect(A,B,col,mix(a,b,.5),.12);
      if(t>0)for(let i=0;i<k;i++)facet(B[i],B[(i+1)%k],add(b,axis,t*.67),col,b);
    }
    function stone(p,x,y,z,col,k=6,noise=.26){
      const turn=R()*TAU;
      const row=(h,phase)=>Array.from({length:k},(_,i)=>{
        const t=i*TAU/k+phase+turn,a=.86+noise*(R()-.5);
        return add(p,[x*cos(t)*a,y*(h+noise*(R()-.5)),z*sin(t)*a]);
      });
      const A=row(-.41,PI/k),B=row(.42,0),low=add(p,Y,-y),hi=add(p,Y,y);
      connect(A,B,col,p,.13);
      for(let i=0;i<k;i++){
        const j=(i+1)%k;
        facet(A[i],A[j],low,col,p);
        facet(B[i],B[j],hi,col,p);
      }
    }
    const tree=grow({...opts,leaf:true});
    const bark=C(P.bark);
    for(const [a,b,s,t] of tree.branches)shoot(a,b,s,t,bark,s>.095?9:5);
    // Above-ground roots taper into a floating patch of turf.
    for(let i=0;i<9;i++){
      const t=i*TAU/9,d=[sin(t),0,cos(t)];
      const point=add(mul(d,.46),Y,.065);
      shoot([0,.36,0],point,.145,.091,bark);
      shoot(point,mul(d,.79+R()*.55),.10,.018,bark);
    }
    if(leaf)for(const {p,s:radius,level} of tree.clusters){
      const rad=hypot(p[0],p[2]);
      const sparse=p[1]<1.65||p[1]+.48*rad<(depth>=3?3.8:2.4);
      const s=radius*(sparse?.22+.19*R():.98);
      const shade=pick(P.leaves),color=mix(C(shade),C(P.low),.04+max(0,3.8-p[1])*.099);
      stone(p,s*1.08,s*.68,s*.99,color,depth===4?4:6,.48);
      if(depth<4){
        for(let i=0;i<3;i++){
          const t=TAU*(i+R()*.7)/3,a=add(p,[s*cos(t)*.77,s*(R()-.35)*.72,s*sin(t)*.77]);
          const q=s*(.23+.33*R());
          stone(a,q*1.08,q*.78,q,mix(color,C(pick(P.leaves)),.57),5,.45);
        }
      }
    }
    R=seed(824);
    const K=23;
    const ground=Array.from({length:K},(_,i)=>{let t=(i+R()*.23)*TAU/K,s=1.97+R()*.43;return [cos(t)*s,-.045*R(),sin(t)*s*.91]});
    const lower=(ring,y,d,r)=>ring.map(a=>[a[0]*d+R()*.2-.1,y-R()*r,a[2]*d+R()*.2-.1]);
    const rim=lower(ground,-.1,1,.14),base=lower(rim,-.34,.95,.16),cut=lower(base,-.62,.72,.26),foot=lower(cut,-.86,.38,.36);
    const center=[0,-.31,0];
    for(let i=0;i<K;i++)facet([0,0,0],ground[i],ground[(i+1)%K],mul(C(P.top),.94+.06*R()),center);
    connect(ground,rim,C(P.top),center);connect(rim,base,C(P.rim),center);
    connect(base,cut,mul(C(P.stone),1.54),center,.35);connect(cut,foot,C(P.stone),center,.31);
    for(let i=0;i<K;i++)facet(foot[i],foot[(i+1)%K],[0,-1.49,0],C(P.stone),center);
    for(let i=0;i<42;i++){
      const t=R()*TAU,h=R()*.35+.045,r=1.46+.46*R();
      const p=[sin(t)*r,-.012,cos(t)*r*.88];
      const color=i%3?C(P.rim):mul(C(P.stone),1.75);
      stone(p,h*1.14,h*.76,h,color,5);
      if(i%3)stone(add(p,Y,h*.42),h*.98,h*.43,h*.97,mul(C(P.top),.95+R()*.2),5);
    }
    for(let i=0;i<130;i++){
      const t=R()*TAU,r=.57+R()*1.37;
      const p=[r*sin(t),.004,r*.88*cos(t)];
      if(i%4===0)stone(add(p,Y,.039),.043,.049,.049,C(pick([P.flower,...P.leaves])),4);
      else for(let j=0;j<3;j++){
        const tip=add(p,[(j-1)*.1,R()*.18+.04,0]);
        facet(p,add(p,[.042,0,.03]),tip,C(P.grass),center);
      }
    }
    for(let i=0;i<12;i++){
      const t=R()*TAU,r=1.34+R()*.99,h=.046+R()**2*.16;
      stone([r*sin(t),-.58-R()*.89,r*cos(t)],h,h*1.35,h,mul(C(P.stone),1.56),5);
    }
    const b=tree.branches.map(a=>a[1]);
    const lo=[0,0,0],hi=[0,0,0];
    const record=(p,s)=>{for(let i=0;i<3;i++){lo[i]=min(lo[i],p[i]-s);hi[i]=max(hi[i],p[i]+s)}};
    b.forEach(p=>record(p,.02));
    tree.clusters.forEach(({p,s})=>record(p,s));
    const aim=[(hi[0]+lo[0])*.41,(max(hi[1],3.5)-1.48)*.5,(hi[2]+lo[2])*.41];
    return {P,season,faces,sun,lo,hi,aim,count:b.length,leaves:leaf?tree.clusters.length:0};
  }
  // Each row of the camera matrix stores scale, rotation and translation together.
  function camera(dir,center,pixels,w,h){
    const u=unit(cross(Y,dir)),v=cross(dir,u),m=[...mul(u,pixels),w*.5-pixels*dot(u,center),
      ...mul(v,-pixels),h*.5+pixels*dot(v,center),...mul(dir,pixels),-pixels*dot(dir,center)];
    return m;
  }
  function raster(scene,m,Z,w,h,pix,wire=false){
    const stroke=max(.57,min(1.85,h/585));
    for(let j=0;j<scene.faces.length;j++){
      const Q=scene.faces[j],A=Q[0],B=Q[1],C=Q[2];
      const ax=A[0]*m[0]+A[1]*m[1]+A[2]*m[2]+m[3],ay=A[0]*m[4]+A[1]*m[5]+A[2]*m[6]+m[7];
      const bx=B[0]*m[0]+B[1]*m[1]+B[2]*m[2]+m[3]-ax,by=B[0]*m[4]+B[1]*m[5]+B[2]*m[6]+m[7]-ay;
      const cx=C[0]*m[0]+C[1]*m[1]+C[2]*m[2]+m[3]-ax,cy=C[0]*m[4]+C[1]*m[5]+C[2]*m[6]+m[7]-ay;
      const crossZ=bx*cy-cx*by;
      if(abs(crossZ)<1e-6)continue;
      const x0=max(0,ceil(ax+min(0,bx,cx))),x1=min(w-1,floor(ax+max(0,bx,cx)));
      const y0=max(0,ceil(ay+min(0,by,cy))),y1=min(h-1,floor(ay+max(0,by,cy)));
      if(x0>x1||y0>y1)continue;
      const az=A[0]*m[8]+A[1]*m[9]+A[2]*m[10]+m[11];
      const bz=B[0]*m[8]+B[1]*m[9]+B[2]*m[10]+m[11]-az,cz=C[0]*m[8]+C[1]*m[9]+C[2]*m[10]+m[11]-az;
      const det=1/crossZ,da=cy*det,db=-by*det;
      const color=Q[3];
      // Convert barycentric weights to distances from the projected edges.
      // Only the nearest triangle contributes, including at branch crossings.
      let hA,hB,hC;
      if(wire){
        const area2=abs(crossZ);
        hA=area2/sqrt(cx*cx+cy*cy);
        hB=area2/sqrt(bx*bx+by*by);
        hC=area2/sqrt((bx-cx)**2+(by-cy)**2);
      }
      for(let y=y0;y<=y1;y++){
        let a=((x0-ax)*cy-(y-ay)*cx)*det,b=((y-ay)*bx-(x0-ax)*by)*det;
        for(let x=x0,q=y*w+x0;x<=x1;x++,q++,a+=da,b+=db){
          if(a<-.00002||b<-.00002||a+b>1.00002)continue;
          const z=az+bz*a+cz*b;
          if(z<=Z[q])continue;
          Z[q]=z;
          if(!pix)continue;
          const i=q*4;
          if(wire){
            const d=min(a*hA,b*hB,(1-a-b)*hC);
            const line=max(0,min(1,1-d/stroke))*(.33+.67*min(1,min(hA,hB,hC)/(2*stroke)));
            pix[i]=9+color[0]*.09+line*126;
            pix[i+1]=25+color[1]*.16+line*183;
            pix[i+2]=53+color[2]*.22+line*177;
          }else{
            pix[i]=color[0];pix[i+1]=color[1];pix[i+2]=color[2];
          }
          pix[i+3]=255;
        }
      }
    }
  }
  function lighting(scene,m,k,Z,w,h,pix){
    const {lightMap:map}=scene,R=map.size,t=map.matrix;
    const rot=new Float64Array(12);
    for(let i=0;i<12;i+=4){
      rot[i+3]=t[i+3];
      for(let j=0;j<3;j++){
        let f=0;for(let d=0;d<3;d++)f+=m[j*4+d]*t[i+d];
        rot[i+j]=f/(k*k);rot[i+3]-=m[4*j+3]*rot[i+j];
      }
    }
    const r=max(1,floor(h/485)),minDepth=.27*k,edge=r*w;
    for(let y=0,q=0;y<h;y++)for(let x=0;x<w;x++,q++){
      const z=Z[q];if(z<-1e7)continue;
      const s=rot[0]*x+rot[1]*y+rot[2]*z+rot[3],v=rot[4]*x+rot[5]*y+rot[6]*z+rot[7],d=rot[8]*x+rot[9]*y+rot[10]*z+rot[11];
      const u=floor(v)*R+floor(s),tol=d+2.65;
      const sh=+(map.Z[u]>tol)+(map.Z[u+1]>tol)+(map.Z[u+R]>tol)+(map.Z[u+R+1]>tol);
      const front=min(Z[q-r],Z[q+r],Z[q-edge],Z[q+edge]),back=max(Z[q-r],Z[q+r],Z[q-edge],Z[q+edge]);
      const line=front<z-minDepth&&front<-1e7?.87:back>z+minDepth?.9:1;
      const a=sh*.25,i=q*4;
      pix[i]=pix[i]*(1-a*.22)*line+6*a;
      pix[i+1]=pix[i+1]*(1-a*.26)*line+4*a;
      pix[i+2]=pix[i+2]*(1-a*.20)*line+21*a;
    }
  }
  function sky(ctx,w,h,scene,yaw){
    const {P,season}=scene;
    const R=seed(911),s=min(h,w);
    const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,P.sky[0]);g.addColorStop(.72,P.sky[1]);g.addColorStop(1,P.sky[2]);
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const X=.153*w-.031*s*sin(yaw),H=.248*h;
    let glow=ctx.createRadialGradient(X,H,s*.095,X,H,.31*s);
    glow.addColorStop(0,P.sun+'6c');glow.addColorStop(1,P.sun+'00');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    ctx.beginPath();ctx.arc(X,H,.096*s,0,TAU);ctx.fillStyle=P.sun;ctx.fill();
    for(let i=0;i<18;i++){
      let x=w*R(),y=h*(.07+.53*R()),r=s*(.04+R()*.14);
      ctx.fillStyle=i%4===0?'#fff6e48c':'#fff7ef55';
      ctx.beginPath();ctx.moveTo(x-r,y);
      ctx.bezierCurveTo(x-r*.54,y-r*.10,x-r*.19,y-r*.012,x,y-r*.1);
      ctx.bezierCurveTo(x+r*.48,y-r*.10,x+r*.68,y-r*.04,x+r,y);
      ctx.fill();
    }
    for(let j=0;j<2;j++){
      ctx.fillStyle=P.hills[j];
      ctx.beginPath();ctx.moveTo(-1,h+1);
      for(let i=-1;i<=96;i++){
        const x=i/95,noise=.052*sin(x*16+j*3+yaw*.17)+.03*cos(x*54+j*2)+.035*(R()-.5);
        const y=h*(.627+.14*j+.15*sin(x*PI)+noise);
        ctx.lineTo(x*w,y);
      }
      ctx.lineTo(w,h+1);ctx.closePath();ctx.fill();
      let fog=ctx.createLinearGradient(0,h*(.57+.13*j),0,h*(j?1.06:.86));fog.addColorStop(0,'#ffffff00');fog.addColorStop(1,P.sky[1]+'fa');
      ctx.fillStyle=fog;ctx.fillRect(0,0,w,h);
    }
    ctx.strokeStyle=season==='frost'?'#eef8ff':'#4a5e72';ctx.lineCap='round';
    for(let i=0;i<5;i++){
      const x=w*.815+s*(R()-.5)*.154,y=h*(.225+R()*.122),k=s*(.004+R()*.009);
      ctx.lineWidth=k*.18;ctx.beginPath();ctx.moveTo(x-k,y-k*.47);
      ctx.quadraticCurveTo(x-k*.3,y-k*.55,x,y);ctx.quadraticCurveTo(x+k*.47,y-k*.75,x+k,y-.53*k);ctx.stroke();
    }
  }
  function particles(ctx,w,h,season,seconds=0){
    const R=seed(713),winter=season==='frost',scale=min(w,h);
    ctx.save();
    for(let i=0;i<(winter?194:46);i++){
      const z=.38+R()*.91,lift=z*(winter?.068:.095);
      const t=(R()+lift*seconds)%1,x=(R()+.076*z*sin(t*6.28+i*1.91)+2+t*.18)%1,y=t;
      let r=z*scale*(winter?.0027:.0043);
      if(!winter&&x>.21&&x<.75&&y<.75)continue;
      ctx.globalAlpha=.44+R()*.56;ctx.fillStyle=winter?'#ffffff':season==='ember'?(R()>.5?'#ed5330':'#ffa332'):'#ffc1d4';
      ctx.beginPath();ctx.ellipse(w*x,h*y,r,r*(winter?1:.44),t*15+i*3.2,0,TAU);ctx.fill();
    }
    ctx.restore();
  }
  function paint(ctx,scene,{yaw=1.62,tilt=.12,zoom=1,atmosphere=true,wire=false}={}){
    const {width:w,height:h}=ctx.canvas;
    const {aim,hi,lo}=scene;
    const dir=[sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)];
    const size=max(hi[1],3.5)+1.6,span=max(5,hi[0]-lo[0],hi[2]-lo[2]);
    const k=min(.885*h/size,.88*w/span)*zoom;
    const m=camera(dir,aim,k,w,h);
    if(!wire&&!scene.lightMap){
      const R=640,t=camera(scene.sun,aim,.82*R/max(span,size),R,R);
      const map=new Float32Array(R*R).fill(-1e8);
      raster(scene,t,map,R,R);
      scene.lightMap={Z:map,matrix:t,size:R};
    }
    if(wire){
      ctx.save();
      const gradient=ctx.createLinearGradient(0,0,0,h);
      gradient.addColorStop(0,'#080d1f');gradient.addColorStop(1,'#101d32');
      ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);ctx.restore();
    }else sky(ctx,w,h,scene,yaw);
    const pixels=ctx.getImageData(0,0,w,h);
    const Z=new Float32Array(w*h).fill(-1e8);
    raster(scene,m,Z,w,h,pixels.data,wire);
    if(!wire)lighting(scene,m,k,Z,w,h,pixels.data);
    ctx.putImageData(pixels,0,0);
    if(atmosphere)particles(ctx,w,h,scene.season);
  }
  return {build,grow,paint,particles};
})();
if(typeof module!=='undefined')module.exports=Grove;
