#version 300 es
// PULSO 16 — path tracer sobre campos de distancia (SDF). Unidades: centímetros.
precision highp float; precision highp int;
uniform vec2 uRes; uniform int uFrame;
uniform vec3 uCam, uTgt; uniform float uFov, uAper, uFocus, uOrtho, uRoll; uniform vec2 uShift;
uniform mat3 uRotA, uRotB; uniform vec3 uPosA, uPosB; uniform int uVarA, uVarB; uniform bool uTwo;
uniform vec3 uBg; uniform float uWall, uExplode, uFloorRough;
uniform vec3 uLp, uLu, uLv, uLe; uniform float uGobo; uniform vec2 uGoboOff;
uniform vec3 uEnvLo, uEnvHi; uniform float uStrip;
uniform sampler2D uDecA, uDecB;
out vec4 o;

uint sd;
float rnd(){ sd = sd*747796405u+2891336453u; uint w=((sd>>((sd>>28u)+4u))^sd)*277803737u; w=(w>>22u)^w; return float(w)/4294967295.0; }
float rb(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float ex(float d, float y, float h, float e){ vec2 w=vec2(d,abs(y)-h)+e; return min(max(w.x,w.y),0.)+length(max(w,0.))-e; }
float box(vec3 p, vec3 b){ vec3 q=abs(p)-b; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.); }
vec2 U(vec2 a, vec2 b){ return a.x<b.x?a:b; }
const float FP[8]=float[8](.9,-.4,.3,-1.1,.6,1.2,-.7,0.1);

vec2 device(vec3 p){
  float bd = box(p-vec3(0,2.+uExplode*5.,0), vec3(16.3,3.+uExplode*5.2,10.7));
  if(bd>.6) return vec2(bd,1.);
  float E=uExplode;
  // chasis inferior
  float foot = rb(p.xz, vec2(16,10),1.5);
  vec2 r = vec2(ex(foot,p.y-.95,.5,.22),2.);
  { vec2 f=abs(p.xz)-vec2(13.4,7.6); r=U(r,vec2(ex(length(f)-.9,p.y-.25,.25,.05),13.)); }
  // placa base (solo visible en despiece)
  if(E>.01){
    vec3 b=p-vec3(0,1.7+E*3.,0);
    r=U(r,vec2(ex(rb(b.xz,vec2(15.2,9.2),.8),b.y,.09,.02),9.));
    vec2 c=b.xz-vec2(2.4,-4.2); r=U(r,vec2(ex(rb(c,vec2(1.8),.1),b.y-.25,.18,.04),10.));
    c=b.xz-vec2(-5.,-4.6); r=U(r,vec2(ex(rb(c,vec2(2.4,1.2),.1),b.y-.25,.18,.04),10.));
    c=b.xz; c.x-=2.1*clamp(round(c.x/2.1),-6.,6.); c.y-=2.6+1.9*clamp(round((c.y-2.6)/1.9),0.,2.);
    r=U(r,vec2(ex(rb(c,vec2(.62,.4),.05),b.y-.2,.14,.03),10.));
    c=b.xz-vec2(11.,-5.); c.x-=1.6*clamp(round(c.x/1.6),-2.,2.); c.y-=1.9*clamp(round(c.y/1.9),-1.,1.);
    r=U(r,vec2(ex(length(c)-.5,b.y-.6,.6,.08),8.));
  }
  // carcasa superior
  vec3 t=p-vec3(0,E*6.5,0);
  float top=ex(foot,t.y-2.33,.77,.2);
  top=max(top,-ex(abs(rb(t.xz,vec2(15.55,9.55),1.1))-.03,t.y-3.1,.05,.0));       // ranura perimetral
  vec2 k=t.xz; k.x=k.x+12.95; k.x-=3.7*clamp(round(k.x/3.7),0.,7.); k.y-=4.3+3.3*clamp(round((k.y-4.3)/3.3),0.,1.);
  top=max(top,-ex(rb(k,vec2(1.56),.36),t.y-3.1,.65,.0));                             // pozos de tecla
  vec2 f=vec2(t.x+12.95,t.z-.1); float fi=clamp(round(f.x/3.7),0.,7.); f.x-=3.7*fi;
  top=max(top,-ex(rb(f,vec2(.13,1.75),.13),t.y-3.1,.6,0.));                          // guías de fader
  top=max(top,-ex(rb(t.xz-vec2(-2.6,-5.6),vec2(4.3,2.9),.35),t.y-3.1,.14,0.));       // pantalla
  { vec2 s=t.xz-vec2(-11.4,-5.6); vec2 id=round(s/.6); vec2 c=s-id*.6; float L=length(id*.6); top=max(top,-ex(L<2.95?length(c)-.19:max(length(s)-2.95,.02)+.1,t.y-3.1,.5,0.)); }
  { vec3 j=vec3(t.x+12.6-2.8*clamp(round((t.x+12.6)/2.8),0.,9.),t.y-2.35,t.z+10.); top=max(top,-max(length(j.xy)-.3,abs(j.z)-1.2)); 
    float ring=max(abs(length(j.xy)-.42)-.11,abs(j.z)-.22); r=U(r,vec2(ring-.02,8.)); }
  r=U(r,vec2(top,1.));
  r=U(r,vec2(ex(rb(t.xz-vec2(-2.6,-5.6),vec2(4.28,2.88),.35),t.y-2.9,.09,.02),6.));
  // controles
  vec3 c=p-vec3(0,E*10.,0);
  vec2 kk=c.xz; kk.x+=12.95; float ki=clamp(round(kk.x/3.7),0.,7.); kk.x-=3.7*ki; kk.y-=4.3+3.3*clamp(round((kk.y-4.3)/3.3),0.,1.);
  r=U(r,vec2(ex(rb(kk,vec2(1.44),.3),c.y-3.05-.035*dot(kk,kk)*.5,.55,.13),3.));
  vec2 kn=c.xz-vec2(6.6,-5.6); kn.x-=2.75*clamp(round(kn.x/2.75),-1.,1.); kn.y-=2.9*(kn.y<0.?-.5:.5);
  float an=atan(kn.y,kn.x);
  r=U(r,vec2(ex(length(kn)-.92+.022*cos(an*28.),c.y-3.75,.72,.1),4.));
  r=U(r,vec2(ex(length(kn)-1.08,c.y-3.15,.12,.05),4.));
  vec2 bk=c.xz-vec2(12.85,-5.6); an=atan(bk.y,bk.x);
  r=U(r,vec2(ex(length(bk)-2.1+.02*cos(an*64.),c.y-3.75,.75,.16),5.));
  vec2 fc=vec2(c.x+12.95-3.7*fi,c.z-.1-FP[int(fi)]);
  { float cap=ex(rb(fc,vec2(.8,.46),.12),c.y-3.5,.4,.1); cap=max(cap,-(length(vec2(fc.y,c.y-4.0))-.17)); r=U(r,vec2(cap,7.)); }
  return r;
}
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
vec3 toA(vec3 p){ return uRotA*(p-uPosA); }
vec3 toB(vec3 p){ return uRotB*(p-uPosB); }
vec2 map(vec3 p){
  float fl=p.y; if(uWall<900.) fl=smin(p.y,p.z+uWall,26.);
  vec2 r=vec2(fl,11.);
  r=U(r,device(toA(p)));
  if(uTwo){ vec2 d=device(toB(p)); d.y+=32.; r=U(r,d); }
  return r;
}
vec3 nrm(vec3 p){ vec2 e=vec2(1,-1)*.004; return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x); }
float march(vec3 ro, vec3 rd, float mx, out float m){
  float t=.01; m=-1.;
  for(int i=0;i<150;i++){ vec2 h=map(ro+rd*t); if(h.x<.0012+.00001*t){ m=h.y; return t; } t+=h.x*.93; if(t>mx) return -1.; }
  return -1.;
}
float gobo(vec3 p, vec3 l){
  if(uGobo<.5) return 1.;
  vec3 q=p+l*((34.-p.y)/l.y);
  if(uGobo>1.5){ float s=sin(q.x*.42+q.z*.16); return smoothstep(-.05,.25,s); }
  vec2 w=q.xz*mat2(.9,.43,-.43,.9)+uGoboOff; vec2 g=abs(fract(w/vec2(17.,23.))-.5)*vec2(17.,23.);
  return smoothstep(.9,1.5,min(8.5-g.x,11.5-g.y)) * step(abs(w.x),34.);
}
vec3 env(vec3 d){
  vec3 c=mix(uEnvLo,uEnvHi,smoothstep(-.3,1.,d.y));
  float a=smoothstep(.10,.06,abs(d.x*.8-d.z*.25-.42))*smoothstep(.15,.3,d.y);
  float b=smoothstep(.22,.15,abs(d.z+.62))*smoothstep(.2,.4,d.y);
  return c+uStrip*(a*1.2+b*.8);
}
void basis(vec3 n,out vec3 a,out vec3 b){ a=normalize(abs(n.y)<.95?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))); b=cross(n,a); }
void material(float m, vec3 q, vec3 ln, int v, out vec3 al, out float ro, out float f0, out vec3 em){
  al=vec3(.5); ro=.45; f0=.04; em=vec3(0);
  vec3 ivory=vec3(.78,.75,.69), blk=vec3(.016), red=vec3(.80,.010,.014);
  if(m<1.5){ al=v==0?ivory:blk; ro=.46; if(v==1) f0=.035; }
  else if(m<2.5){ al=v==0?vec3(.03):vec3(.012); ro=.5; }
  else if(m<3.5){
    float kx=clamp(round((q.x+12.95)/3.7),0.,7.), kz=q.z>5.95?1.:0.; int id=int(kz*8.+kx);
    bool beat=(id%4)==0;
    al=v==0?(beat?vec3(.02):vec3(.60,.585,.55)):(beat?vec3(.72,.70,.65):vec3(.032));
    if(id==0||id==11) al=red; ro=.5;
  }
  else if(m<4.5){ al=v==0?vec3(.018):vec3(.028); ro=.36; }
  else if(m<5.5){ al=red; ro=.34; }
  else if(m<6.5){ al=vec3(.004); ro=.07; f0=.05; }
  else if(m<7.5){ al=v==0?vec3(.02):vec3(.72,.70,.65); ro=.4; }
  else if(m<8.5){ al=vec3(.55,.54,.52); ro=.28; f0=.65; }
  else if(m<9.5){ al=vec3(.30,.006,.010); ro=.4; if(fract(q.x*1.3)<.06||fract(q.z*1.1)<.06) al=vec3(.5,.32,.12); }
  else if(m<10.5){ al=vec3(.012); ro=.4; }
  else al=vec3(.02);
  if(m>.5&&m<7.6&&ln.y>.85&&m!=2.){
    vec2 uv=(q.xz+vec2(16,10))/vec2(32,20);
    if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){ vec4 d=v==0?texture(uDecA,uv):texture(uDecB,uv);
      vec3 dc=pow(d.rgb,vec3(2.2)); if(m>5.5&&m<6.5) em=dc*d.a*1.15; else al=mix(al,dc,d.a); }
  }
}
void main(){
  sd=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(uFrame)*26699u+1u; rnd();rnd(); sd^=uint(uFrame)*7919u; rnd();
  vec2 px=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5-.5*uRes)/uRes.y+uShift;
  vec3 fw=normalize(uTgt-uCam), rt=normalize(cross(fw,abs(fw.y)>.999?vec3(0,0,-1):vec3(0,1,0))), up=cross(rt,fw);
  float cr=cos(uRoll),sr=sin(uRoll); vec3 r2=rt*cr+up*sr; up=up*cr-rt*sr; rt=r2;
  vec3 ro,rd;
  if(uOrtho>0.){ ro=uCam+(rt*px.x+up*px.y)*uOrtho; rd=fw; }
  else { rd=normalize(fw+ (rt*px.x+up*px.y)*2.*tan(uFov*.5)); ro=uCam;
    if(uAper>0.){ vec3 fp=ro+rd*(uFocus/dot(rd,fw)); float a=6.2831853*rnd(), s=sqrt(rnd())*uAper; ro+=rt*cos(a)*s+up*sin(a)*s; rd=normalize(fp-ro); } }
  vec3 L=vec3(0), T=vec3(1); float mask=0.; bool spec=true;
  vec3 ln0=normalize(cross(uLu,uLv)); float LA=4.*length(uLu)*length(uLv);
  for(int b=0;b<5;b++){
    float m; float t=march(ro,rd,400.,m);
    // luz rectangular vista por rayos especulares
    float dn=dot(rd,ln0); if(spec&&b>0&&uGobo<.5&&abs(dn)>1e-4){ float tl=dot(uLp-ro,ln0)/dn; if(tl>0.&&(t<0.||tl<t)){ vec3 h=ro+rd*tl-uLp; if(abs(dot(h,normalize(uLu)))<length(uLu)&&abs(dot(h,normalize(uLv)))<length(uLv)){ L+=T*min(uLe,vec3(6)); break; } } }
    if(t<0.){ L+=T*(b==0?uBg*.9:env(rd)); break; }
    vec3 p=ro+rd*t, n=nrm(p); if(dot(n,rd)>0.) n=-n;
    vec3 al,em; float rg,f0; int v=uVarA; vec3 q=p, ln=n;
    if(m>31.){ v=uVarB; m-=32.; q=toB(p); ln=uRotB*n; } else if(m<10.9||m>11.1){ q=toA(p); ln=uRotA*n; }
    if(m>10.9&&m<11.1){ al=uBg; rg=uFloorRough; f0=uFloorRough>.9?0.:.03; em=vec3(0); }
    else { material(m,q,ln,v,al,rg,f0,em); if(b==0) mask=1.; }
    L+=T*em;
    float F=f0<=0.?0.:f0+(1.-f0)*pow(1.-max(dot(n,-rd),0.),5.)*(1.-rg*.7);
    if(rnd()<F){
      if(f0>.4) T*=al; spec=true;
      float a=rg*rg, u=rnd(), ph=6.2831853*rnd(), ct=sqrt((1.-u)/(1.+(a*a-1.)*u)), st=sqrt(1.-ct*ct);
      vec3 x,y; basis(n,x,y); vec3 h=normalize(x*cos(ph)*st+y*sin(ph)*st+n*ct);
      rd=reflect(rd,h); if(dot(rd,n)<=0.) break; ro=p+n*.006;
    } else {
      spec=false; T*=al; if(f0>.4) break;
      vec3 lp=uLp+uLu*(2.*rnd()-1.)+uLv*(2.*rnd()-1.), ld=lp-p; float d2=dot(ld,ld), dl=sqrt(d2); ld/=dl;
      float cl=abs(dot(ld,ln0)), cs=dot(n,ld);
      if(cs>0.){ float gm=gobo(p,ld); if(gm>0.){ float mm; float ts=march(p+n*.006,ld,min(dl-.1,160.),mm); if(ts<0.) L+=T*uLe*gm*cs*cl*LA/(d2*3.14159265); } }
      float u=rnd(), ph=6.2831853*rnd(); vec3 x,y; basis(n,x,y); rd=normalize(x*cos(ph)*sqrt(u)+y*sin(ph)*sqrt(u)+n*sqrt(1.-u)); ro=p+n*.006;
    }
    if(b>1){ float pr=clamp(max(T.x,max(T.y,T.z)),.1,.95); if(rnd()>pr) break; T/=pr; }
  }
  o=vec4(min(L,vec3(7)),mask);
  if(any(isnan(o))||any(isinf(o))) o=vec4(0);
}
