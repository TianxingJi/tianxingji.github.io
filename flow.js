/* Unstable Fluids. A 2D browser study of moving boundaries from
   github.com/TianxingJi/3D-Stable-Fluids. Velocities live on cell faces. */
const Flow=(()=>{
  'use strict';
  const {min,max,abs,sin,cos,floor,round,sqrt,exp}=Math;
  const clamp=(a,lo,hi)=>max(lo,min(hi,a));
  const field=n=>new Float32Array(n);
  function create(h=112){
    const w=round(h*1.5),size=w*h;
    const gas=new Uint8Array(size);
    const u=field(size),v=field(size),a=field(size),b=field(size);
    const u0=field(size),v0=field(size),a0=field(size),b0=field(size);
    const curl=field(size),weight=field(size),vx=field(size),vy=field(size);
    const r=round(h*.085);
    let cx=round(w*.5),cy=round(h*.52),dx=0,dy=0,time=0;
    // No cell that has just changed material carries density into its new state.
    function walls(x=cx,y=cy){
      const nx=clamp(round(x),r+3,w-r-3),ny=clamp(round(y),r+3,h-r-3);
      dx=clamp(nx-cx,-2,2);dy=clamp(ny-cy,-2,2);
      cx=nx;cy=ny;
      for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
        const free=+(i<cx-r||i>=cx+r||j<cy-r||j>=cy+r);
        if(!free||!gas[k])a[k]=b[k]=u[k]=v[k]=0;
        gas[k]=free;
      }
      for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
        const n=gas[k+1]+gas[k-1]+gas[k+w]+gas[k-w];
        weight[k]=gas[k]&&n?1.81/n:0;
      }
      solid();
    }
    function solid(){
      for(let j=cy-r;j<cy+r;j++)for(let i=cx-r,k=j*w+i;i<=cx+r;i++,k++)u[k]=dx;
      for(let j=cy-r;j<=cy+r;j++)for(let i=cx-r,k=j*w+i;i<cx+r;i++,k++)v[k]=dy;
    }
    function project(count){
      // Relax the divergence constraint only over fluid neighbors.
      for(let t=0;t<count;t++){
        // Ease the pressure relaxation around newly moving faces, especially by walls.
        const relax=abs(dx)+abs(dy)>1e-4?(t>=count-2?.58:.88):1;
        for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
          if(!gas[k])continue;
          const p=(u[k+1]-u[k]+v[k+w]-v[k])*weight[k]*relax;
          u[k]+=gas[k-1]*p;u[k+1]-=gas[k+1]*p;
          v[k]+=gas[k-w]*p;v[k+w]-=gas[k+w]*p;
        }
      }
    }
    function sample(q,x,y){
      x=clamp(x,.001,w-1.001);y=clamp(y,.001,h-1.001);
      const i=x|0,j=y|0,k=i+j*w,fx=x-i,fy=y-j;
      return (q[k]+fx*(q[k+1]-q[k]))*(1-fy)+(q[k+w]+fx*(q[k+w+1]-q[k+w]))*fy;
    }
    function jet(x,y,r,sx,sy,heat,cold){
      for(let j=max(2,floor(y-2*r));j<min(h-2,y+2*r);j++)for(let i=max(2,floor(x-2*r));i<min(w-2,x+2*r);i++){
        const k=j*w+i;if(!gas[k])continue;
        const d=((i-x)**2+(j-y)**2)/(r*r),f=exp(-1.55*d);
        u[k]+=f*(sx-u[k])*.74;v[k]+=f*(sy-v[k])*.68;
        a[k]=min(1.7,a[k]+heat*f);
        b[k]=min(1.7,b[k]+cold*f);
      }
    }
    function advectVel(){
      for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
        if(!gas[k])continue;
        if(gas[k-1]){
          const cv=(v[k]+v[k-1]+v[k+w]+v[k+w-1])*.25;
          u0[k]=sample(u,i-u[k],j-cv)*.996;
        }
        if(gas[k-w]){
          const cu=(u[k]+u[k+1]+u[k-w]+u[k-w+1])*.25;
          v0[k]=sample(v,i-cu,j-v[k])*.996;
        }
      }
      u.set(u0);v.set(v0);solid();
    }
    function forces(strength){
      for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
        curl[k]=gas[k]&&gas[k-1]&&gas[k-w]?v[k]-v[k-1]-u[k]+u[k-w]:0;
      }
      for(let j=2;j<h-2;j++)for(let i=2,k=j*w+2;i<w-2;i++,k++){
        if(!gas[k])continue;
        const x=abs(curl[k+1])-abs(curl[k-1]),y=abs(curl[k+w])-abs(curl[k-w]);
        const f=strength*curl[k]/(sqrt(x*x+y*y)+.0001);
        if(gas[k-1])u[k]=clamp(u[k]+f*y,-2.9,2.9);
        if(gas[k-w])v[k]=clamp(v[k]-f*x-.027*min(1,a[k]+b[k]),-3.2,2.9);
      }
    }
    // Backtrace each dye, then clamp a MacCormack correction to the source stencil.
    function transport(){
      for(let j=1;j<h-1;j++)for(let i=1,k=j*w+1;i<w-1;i++,k++){
        if(!gas[k]){a0[k]=b0[k]=0;continue}
        const x=vx[k]=(u[k]+u[k+1])*.5,y=vy[k]=(v[k]+v[k+w])*.5;
        a0[k]=sample(a,i-x,j-y);b0[k]=sample(b,i-x,j-y);
      }
      for(let j=1;j<h-1;j++){
        const life=(1-1.36/h)*min(1,.72+.28*j/(h*.13));
        for(let i=1,k=j*w+1;i<w-1;i++,k++){
          if(!gas[k]){u0[k]=v0[k]=0;continue}
          const x=vx[k],y=vy[k],p=(clamp(i-x,.001,w-1.001)|0)+(clamp(j-y,.001,h-1.001)|0)*w;
          const mx=max(a[p],a[p+1],a[p+w],a[p+w+1]),my=max(b[p],b[p+1],b[p+w],b[p+w+1]);
          u0[k]=life*clamp(a0[k]+.47*(a[k]-sample(a0,i+x,j+y)),0,mx);
          v0[k]=life*clamp(b0[k]+.47*(b[k]-sample(b0,i+x,j+y)),0,my);
        }
      }
      a.set(u0);b.set(v0);
      u0.fill(0);v0.fill(0);
    }
    function step({swirl=.285,source=true}={}){
      const t=++time;
      advectVel();
      if(source){
        const r=h*.043;
        jet(w*.379+sin(.078*t)*.019*w,h*.9,r,.91+sin(t*.14)*.38,-2.17-.38*sin(.044*t),0,.52);
        jet(w*.621+cos(.069*t)*.012*w,h*.9,r,-.84+.42*cos(.12*t),-2.3+.22*sin(.104*t),.51,0);
      }
      forces(swirl);solid();project(9);transport();
      dx*=.36;dy*=.36;
    }
    function restore(bytes,frame){
      if(bytes.length!==4*size)throw Error('Invalid simulation state');
      reset();
      for(let k=0;k<size;k++){
        u[k]=(bytes[k]-128)/38;v[k]=(bytes[k+size]-128)/38;
        a[k]=bytes[k+2*size]/149;b[k]=bytes[k+3*size]/149;
      }
      time=frame;
    }
    function reset(){
      for(const f of [u,v,a,b,u0,v0,a0,b0,curl,vx,vy])f.fill(0);
      walls(w*.5,h*.52);dx=dy=time=0;solid();
    }
    walls();
    return {a,b,u,v,gas,w,h,r,step,reset,restore,project,transport,jet,
      move:(x,y)=>walls(x*w,y*h),get x(){return cx},get y(){return cy},get frame(){return time}};
  }
  function dye(ctx,S,view='ink'){
    const {a,b,u,v,h,w}=S,W=ctx.canvas.width,H=ctx.canvas.height;
    const pixels=ctx.createImageData(W,H),dst=pixels.data;
    const heat=new Float32Array(1536),cold=new Float32Array(1536);
    for(let i=0;i<512;i++){
      const t=i/256,f=1-exp(-t*2.38),g=1-exp(-t*1.2);
      heat[i*3]=min(255,256*f+16*g);heat[i*3+1]=20*f+212*g*g;heat[i*3+2]=59*f+49*g*g;
      cold[i*3]=18*f+48*g*g;cold[i*3+1]=123*f+149*g*g;cold[i*3+2]=256*f+7*g;
    }
    for(let y=0,index=0;y<H;y++){
      const j=clamp((y+.5)*h/H-.5,.001,h-1.001),py=j|0,ry=j-py;
      const fade=min(1,y/(H*.2),(H-y)/(H*.13))**1.5;
      for(let x=0;x<W;x++,index+=4){
        const i=clamp((x+.5)*w/W-.5,.001,w-1.001),px=i|0,rx=i-px,k=px+py*w;
        const l=(1-rx)*(1-ry),r=rx*(1-ry),t=(1-rx)*ry,q=rx*ry;
        const edge=fade*min(1,x/(W*.09),(W-x)/(W*.09));
        const red=edge*(a[k]*l+a[k+1]*r+a[k+w]*t+a[k+w+1]*q),blue=edge*(b[k]*l+b[k+1]*r+b[k+w]*t+b[k+w+1]*q);
        const f=min(511,red*256|0)*3,g=min(511,blue*256|0)*3;
        const light=1-(x/W-.5)**2*1.7-(y/H-.5)**2*1.5;
        const grad=(a[k]+b[k]-a[k+1]-b[k+1])*(1-ry)+(a[k+w]+b[k+w]-a[k+w+1]-b[k+w+1])*ry;
        const rise=(a[k]+b[k]-a[k+w]-b[k+w])*(1-rx)+(a[k+1]+b[k+1]-a[k+w+1]-b[k+w+1])*rx;
        const detail=(grad+rise)*.49*edge,glint=max(0,detail)*53;
        if(view==='ink'){
          dst[index]=6+light*6+(heat[f]+cold[g])*(1+detail)+glint;
          dst[index+1]=10+light*9+(heat[f+1]+cold[g+1])*(1+detail)+glint;
          dst[index+2]=22+light*19+(heat[f+2]+cold[g+2])*(1+detail)+glint;
        }else{
          const c=(v[k+1]-v[k]-u[k+w]+u[k])*edge;
          const L=1-exp(-abs(c)*3.6);
          dst[index]=9+light*5+L*(c>0?253:61);
          dst[index+1]=16+light*11+L*(c>0?132:198);
          dst[index+2]=34+light*15+L*(c>0?74:253);
        }
        dst[index+3]=255;
      }
    }
    ctx.putImageData(pixels,0,0);
  }
  function obstacle(ctx,S,active=false){
    const {width:W,height:H}=ctx.canvas,{x,y,w,h,r}=S;
    const a=(x-r)*W/w,b=(y-r)*H/h,c=2*r*W/w,d=2*r*H/h;
    ctx.save();ctx.translate(a,b);
    const metal=ctx.createLinearGradient(0,0,c,d);
    metal.addColorStop(0,'#354666');metal.addColorStop(.36,'#152039');metal.addColorStop(1,'#080e21');
    ctx.fillStyle=metal;ctx.fillRect(0,0,c,d);
    const edge=ctx.createLinearGradient(0,d,c,0);
    edge.addColorStop(0,'#32ddff');edge.addColorStop(.48,'#fffff7');edge.addColorStop(1,'#ff956d');
    ctx.strokeStyle=active?'#ffffff':edge;ctx.lineWidth=max(1,.012*d);
    ctx.shadowColor=active?'#ffffff88':'#ffffff55';ctx.shadowBlur=d*.06;
    ctx.strokeRect(0,0,c,d);
    ctx.fillStyle=active?'white':'#cdd4e9';
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      ctx.beginPath();ctx.arc(c*(.5+.082*i),d*(.5+.082*j),d*.014,0,6.29);ctx.fill();
    }
    ctx.restore();
  }
  function render(ctx,S,view='ink'){dye(ctx,S,view);obstacle(ctx,S)}
  return {create,dye,obstacle,render};
})();
if(typeof module!=='undefined')module.exports=Flow;
