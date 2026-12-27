/* Parallel cross sections of three closed curves. A small CPU rasterizer keeps
   the study local and idle between interactions. No graphics library required. */
function drawForm(ctx, kind, yaw, pitch, roll, quick = false) {
  const W = ctx.canvas.width, H = ctx.canvas.height, tau = Math.PI*2;
  const ribs = [192,168,208][kind], nu = quick ? ribs : ribs * 2, nv = quick ? 20 : 52;
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm=([x,y,z])=>{const s=Math.hypot(x,y,z)||1;return [x/s,y/s,z/s]};
  const {sin,cos,max,min,floor,ceil}=Math;
  const c=cos(yaw),s=sin(yaw),d=cos(pitch),e=sin(pitch),f=cos(roll),g=sin(roll);
  function curve(u) {
    if (kind===0) return [sin(u)+2*sin(2*u),cos(u)-2*cos(2*u),-1.27*sin(3*u)];
    if (kind===1) return [2.61*cos(u),2.02*sin(u),1.16*sin(3*u)];
    const R=2.1+0.87*cos(4*u);
    return [R*cos(u), R*sin(u),1.28*sin(2*u)];
  }
  function rotate([x,y,z]) {
    const a=x*c+z*s,b=z*c-x*s,t=y*d-b*e;
    return [a*f-t*g,a*g+t*f,y*e+b*d]
  }
  let loX=1e3,hiX=-loX,loY=loX,hiY=-loX;
  const verts=new Float32Array((nu+1)*(nv+1)*5);
  let k=0;
  for(let i=0;i<=nu;i++){
    const u=tau*i/nu, P=rotate(curve(u)), S=curve(u-.0001),R=curve(u+.0001);
    const T=norm(rotate(R.map((n,j)=>n-S[j])));
    const L=norm(cross(T,rotate([0,0,1]))), B=cross(L,T);
    const r=[.835,.91,.76][kind];
    for(let j=0;j<=nv;j++){
      const v=tau*j/nv, a=cos(v),b=sin(v);
      const n0=a*L[0]+b*B[0], n1=a*L[1]+b*B[1],n2=a*L[2]+b*B[2];
      const z=P[2]+n2*r, persp=1/(1-z*.039);
      const x=(P[0]+n0*r)*persp,y=(P[1]+n1*r)*persp;
      loX=min(x,loX); hiX=max(x,hiX);loY=min(y,loY);hiY=max(y,hiY);
      const shine=-.42*n0-.71*n1+.56*n2;
      const gloss=max(0,-.35*n0-.59*n1+.73*n2);
      const light=.30+.47*shine+.043*z+.13*gloss**9+.055*(1-Math.abs(n2))**3;
      verts[k++]=x;verts[k++]=y;verts[k++]=z;verts[k++]=light;verts[k++]=i*ribs/nu;
    }
  }
  const scale=.963*Math.min(W/(hiX-loX),H/(hiY-loY));
  const dx=W*.5-scale*(loX+hiX)/2,dy=H*.5-scale*(loY+hiY)/2;
  for(let i=0;i<verts.length;i+=5){verts[i]=verts[i]*scale+dx;verts[i+1]=verts[i+1]*scale+dy}
  const img=ctx.createImageData(W,H),dst=img.data,depth=new Float32Array(W*H);
  depth.fill(-99);
  function tri(a,b,c){
    const v=verts,X=v[a],Y=v[a+1],x1=v[b],y1=v[b+1],x2=v[c],y2=v[c+1];
    const bx=x1-X,by=y1-Y,cx=x2-X,cy=y2-Y,den=bx*cy-by*cx;
    if(den<=.0001)return;
    const start=max(0,ceil(min(X,x1,x2))),stop=min(W-1,floor(max(X,x1,x2)));
    const top=max(0,ceil(min(Y,y1,y2))),bottom=min(H-1,floor(max(Y,y1,y2)));
    const z0=v[a+2],zb=v[b+2]-z0,zc=v[c+2]-z0;
    const l0=v[a+3],lb=v[b+3]-l0,lc=v[c+3]-l0;
    const u0=v[a+4],ub=v[b+4]-u0,uc=v[c+4]-u0;
    const inv=1/den,bi=cy*inv,ci=-by*inv;
    const smoothing=Math.min(1,1.25*Math.hypot(bi*ub+ci*uc,(bx*uc-cx*ub)*inv));
    for(let y=top;y<=bottom;y++){
      let p=((start-X)*cy-(y-Y)*cx)*inv, q=(bx*(y-Y)-by*(start-X))*inv;
      for(let x=start,idx=y*W+start;x<=stop;x++,p+=bi,q+=ci,idx++){
        if(p<-.00008||q<-.00008||p+q>1.00008)continue;
        const z=z0+zb*p+zc*q;
        if(z<depth[idx])continue;
        depth[idx]=z;
        const t=u0+p*ub+q*uc, phase=t-floor(t);
        const rib=(.52+phase*.72+(phase>.79?.34:0)-(phase<.12?.40:0))*(1-smoothing)+.89*smoothing;
        let light=min(1,max(0,l0+lb*p+lc*q));
        light=min(1,light*rib);
        const j=4*idx,shine=light**3;
        dst[j]=7+29*light+138*shine;
        dst[j+1]=18+67*light+125*shine;
        dst[j+2]=107+149*Math.min(1,light*1.8);
        dst[j+3]=255;
      }
    }
  }
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
    const a=(i*(nv+1)+j)*5,b=a+(nv+1)*5;
    tri(a,b,a+5);tri(b,b+5,a+5);
  }
  ctx.putImageData(img,0,0)
}
if(typeof module!=='undefined')module.exports=drawForm;
