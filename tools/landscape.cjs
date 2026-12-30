// Draws the site's layered-paper landscapes with the white marble. See CLAUDE.md for how to use it.
const {Worker,isMainThread,workerData}=require('worker_threads'),fs=require('fs'),zlib=require('zlib'),os=require('os');
const M=1024;
const PAL={sky:[[.16,.27,.42],[.27,.4,.56],[.42,.54,.68],[.58,.68,.78],[.73,.8,.86],[.84,.88,.91]],
 deep:[[.03,.07,.16],[.05,.12,.26],[.09,.2,.4],[.16,.31,.56],[.3,.47,.7],[.55,.68,.82]],
 ink:[[.012,.022,.045],[.022,.04,.08],[.04,.07,.13],[.07,.115,.2],[.11,.17,.28],[.17,.245,.38]],
 slate:[[.1,.15,.2],[.17,.24,.31],[.28,.36,.44],[.42,.5,.57],[.6,.66,.71],[.76,.8,.83]],
 mist:[[.5,.57,.64],[.66,.71,.76],[.79,.82,.85],[.87,.89,.905],[.92,.925,.93],[.94,.94,.94]]};
const field=(seed,fr,warp)=>{let s=(seed*2654435761)>>>0;const R=()=>{s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return s/4294967296};for(let i=0;i<9;i++)R();
 const W=(n,lo,hi)=>[...Array(n)].map(()=>{const a=R()*6.2832,k=(lo+(hi-lo)*R())*fr;return[Math.cos(a)*k,Math.sin(a)*k,R()*6.2832,1/Math.sqrt(k)]});
 const A=W(11,2.2,6.5),B=W(5,2,4.5),C=W(5,2,4.5),ev=(w,x,y)=>{let t=0;for(const q of w)t+=Math.sin(q[0]*x+q[1]*y+q[2])*q[3];return t};
 const F=new Float32Array(new SharedArrayBuffer(M*M*4));let lo=9e9,hi=-9e9;
 for(let y=0;y<M;y++)for(let x=0;x<M;x++){const u=x/M*6,v=y/M*6,f=ev(A,u/3+ev(B,u/3,v/3)*warp,v/3+ev(C,u/3,v/3)*warp);F[y*M+x]=f;if(f<lo)lo=f;if(f>hi)hi=f}
 for(let i=0;i<M*M;i++)F[i]=Math.min(.9999,Math.max(0,((F[i]-lo)/(hi-lo)-.1)/.8));return F};
if(isMainThread){
 const o=Object.assign({w:300,h:300,seed:1,fr:1,warp:.05,n:7,H:90,el:50,span:620,pal:'sky',bc:[.92,.93,.93],soft:.34,spp:9,sun:[-.72,-.36,.6],r:14,b:[.5,.5,.13],cx:.5,cy:.5},JSON.parse(process.argv[2]));
 const F=field(o.seed,o.fr,o.warp),lev=(x,y)=>Math.floor(F[(y|0)*M+(x|0)]*o.n);
 if(o.b){let best=-1,P;for(let y=(o.b[1]-o.b[2])*M;y<(o.b[1]+o.b[2])*M;y+=5)for(let x=(o.b[0]-o.b[2])*M;x<(o.b[0]+o.b[2])*M;x+=5){const l=lev(x,y);let d=4;for(;d<60;d+=2){let ok=1;for(let a=0;a<6.28;a+=.4)if(lev(x+Math.cos(a)*d,y+Math.sin(a)*d)!==l){ok=0;break}if(!ok)break}if(d>best){best=d;P=[x,y,l/(o.n-1)*o.H+o.r]}}o.ball=P}
 const out=new SharedArrayBuffer(o.w*o.h*3),T=o.T||os.cpus().length;let d=0;
 for(let t=0;t<T;t++)new Worker(__filename,{workerData:{o,F,out,t,T}}).on('error',e=>{console.error(e);process.exit(1)}).on('exit',()=>{if(++d<T)return;
  const raw=Buffer.alloc((o.w*3+1)*o.h),src=Buffer.from(out);for(let y=0;y<o.h;y++)src.copy(raw,y*(o.w*3+1)+1,y*o.w*3,(y+1)*o.w*3);
  const ch=(t,b)=>{const a=Buffer.concat([Buffer.from(t),b]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(b.length);c.writeUInt32BE(zlib.crc32(a));return Buffer.concat([l,a,c])},ih=Buffer.alloc(13);
  ih.writeUInt32BE(o.w,0);ih.writeUInt32BE(o.h,4);ih[8]=8;ih[9]=2;fs.writeFileSync(process.argv[3],Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw)),ch('IEND',Buffer.alloc(0))]))});
}else{
 const {o,F,out,t,T}=workerData,O=new Uint8Array(out),N=o.n,H=o.H,R=Math.random,c=o.cols||PAL[o.pal],B=o.ball,r2=o.r*o.r;
 const f=(x,y)=>{x=x<0?0:x>M-2?M-2:x;y=y<0?0:y>M-2?M-2:y;const a=x|0,b=y|0,u=x-a,v=y-b,i=b*M+a;return (F[i]*(1-u)+F[i+1]*u)*(1-v)+(F[i+M]*(1-u)+F[i+M+1]*u)*v},hs=H/(N-1),hh=(x,y)=>((f(x,y)*N)|0)*hs;
 const L=Math.hypot(...o.sun),S=o.sun.map(v=>v/L),el=o.el*Math.PI/180,D=o.span*2.1,cy=Math.cos(el),sy=Math.sin(el),X0=o.cx*M,Y0=o.cy*M,C=[X0,Y0-cy*D,H*.5+sy*D],hw=o.span/2/D,ap=4.2;
 const sph=(x,y,z,a,b,g)=>{if(!B)return 1e9;const p=x-B[0],q=y-B[1],w=z-B[2],bb=p*a+q*b+w*g,cc=p*p+q*q+w*w-r2,e=bb*bb-cc;if(e<0)return 1e9;const s=-bb-Math.sqrt(e);return s>.02?s:1e9};
 const occ=(x,y,z,a,b,g,mx)=>{if(sph(x,y,z,a,b,g)<mx)return true;const k=1.25;for(let s=k*R();s<mx;s+=k){const Z=z+g*s;if(Z>H)return false;if(hh(x+a*s,y+b*s)>Z)return true}return false};
 for(let py=t;py<o.h;py+=T)for(let px=0;px<o.w;px++){let r=0,g=0,b=0;const G=Math.ceil(Math.sqrt(o.spp));
  for(let q=0;q<o.spp;q++){const u=((px+(q%G+R())/G)/o.w*2-1)*hw,v=-((py+((q/G|0)+R())/G)/o.h*2-1)*hw*o.h/o.w,a=R()*6.2832,m=Math.sqrt(R())*ap,ca=Math.cos(a)*m,sa=Math.sin(a)*m;
   const ox=C[0]+ca,oy=C[1]+sy*sa,oz=C[2]+cy*sa;let dx=C[0]+u*D-ox,dy=C[1]+(cy+sy*v)*D-oy,dz=C[2]+(-sy+cy*v)*D-oz,l=Math.hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l;
   const s0=(H+.5-oz)/dz;let sb=sph(ox,oy,oz,dx,dy,dz),s=s0;for(;s<s0+500;s+=1){const Z=oz+dz*s;if(Z<=hh(ox+dx*s,oy+dy*s)||Z<-1)break}
   let x,y,z,nx=0,ny=0,nn=1,A;
   if(sb<s){x=ox+dx*sb;y=oy+dy*sb;z=oz+dz*sb;nx=(x-B[0])/o.r;ny=(y-B[1])/o.r;nn=(z-B[2])/o.r;A=o.bc}
   else{let lo=s-1,hi=s;for(let i=0;i<9;i++){const k=(lo+hi)/2;if(oz+dz*k<=hh(ox+dx*k,oy+dy*k))hi=k;else lo=k}x=ox+dx*hi;y=oy+dy*hi;z=oz+dz*hi;const h=hh(x,y),lv=Math.min(N-1,Math.round(h/hs));
    const e=2.5,gx=f(x-e,y)-f(x+e,y),gy=f(x,y-e)-f(x,y+e),j=Math.hypot(gx,gy)||1e-9;let bev=1;
    if(h-z>.05){nx=gx/j;ny=gy/j;nn=0;x=ox+dx*lo+nx*.05;y=oy+dy*lo+ny*.05;z=oz+dz*lo}else{z=h+.03;const ds=(f(x,y)*N-lv)/(j/(2*e)*N);if(ds<.7&&lv>0)bev=1.05}
    const ci=lv/(N-1)*(c.length-1),i0=Math.min(c.length-2,ci|0),w=ci-i0;A=[0,1,2].map(i=>(c[i0][i]*(1-w)+c[i0+1][i]*w)*bev)}
   const sx=S[0]+(R()-.5)*o.soft,sY=S[1]+(R()-.5)*o.soft,sz=S[2]+(R()-.5)*o.soft,nl=sx*nx+sY*ny+sz*nn,sun=nl>0&&!occ(x,y,z,sx,sY,sz,400)?nl*1.22:0;
   let ax,ay,az;do{ax=R()*2-1;ay=R()*2-1;az=R()*2-1;l=ax*ax+ay*ay+az*az}while(l>1||l<.01);l=Math.sqrt(l);ax=ax/l+nx;ay=ay/l+ny;az=az/l+nn;l=Math.hypot(ax,ay,az)||1;ax/=l;ay/=l;az/=l;
   const op=az>0&&!occ(x,y,z,ax,ay,az,150),e=op?.52:.17;let sp=0;if(sb<s&&sun>0){const hx=sx-dx,hy=sY-dy,hz=sz-dz,hl=Math.hypot(hx,hy,hz);sp=Math.pow(Math.max(0,(hx*nx+hy*ny+hz*nn)/hl),60)*.32}
   r+=A[0]*(sun*1.02+e*.94)+sp;g+=A[1]*(sun+e*.99)+sp;b+=A[2]*(sun*.965+e*1.09)+sp}
  const p=(py*o.w+px)*3,tm=v=>{v=v/o.spp;v=v>.72?.72+.28*(1-Math.exp(-(v-.72)/.28)):v;return Math.max(0,Math.min(255,255*Math.pow(v,1/1.28)+(R()-.5)*1.6))};O[p]=tm(r);O[p+1]=tm(g);O[p+2]=tm(b)}
}
