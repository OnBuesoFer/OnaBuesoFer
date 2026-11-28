/* Se ejecuta DENTRO del navegador (inyectado por render-assets.mjs). */
window.PULSO = (() => {
  const rotX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1,0,0, 0,c,s, 0,-s,c]; };
  const mul = (a, b) => { const o = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(a[r]*b[c*3] + a[3+r]*b[c*3+1] + a[6+r]*b[c*3+2]); return o; };
  const rotY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c,0,-s, 0,1,0, s,0,c]; };
  const rotZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c,s,0, -s,c,0, 0,0,1]; };
  /** Matriz mundo → local (inversa = transpuesta de la rotación del objeto). */
  const inv = ([x=0, y=0, z=0, spin=0]) => { const m = mul(mul(rotY(y), mul(rotX(x), rotZ(z))), rotY(spin)); return [m[0],m[3],m[6], m[1],m[4],m[7], m[2],m[5],m[8]]; };

  function decal(v) {
    const S = 128, c = document.createElement('canvas'); c.width = 32 * S; c.height = 20 * S;
    const g = c.getContext('2d'); g.scale(S, S); g.translate(16, 10);
    const ink = v === 0 ? '#0b0b0b' : '#eeeae0', bone = '#eeeae0', red = '#ff1a24';
    const text = (s, x, y, size, { w = 500, a = 'left', col = ink, f = 'NM', ls = 0 } = {}) => { g.font = `${w} ${size}px ${f}`; g.letterSpacing = `${ls}px`; g.textAlign = a; g.textBaseline = 'alphabetic'; g.fillStyle = col; g.fillText(s, x, y); };
    // rotulación de panel
    text('PULSO', -14.35, -8.72+.12, .62, { w: 700, ls: -.02 }); text('16', -12.2, -8.6, .62, { w: 700, col: red });
    text('Secuenciador modular de 16 pasos', -10.9, -8.6, .3);
    text('Ref. OBF—T/016', 14.35, -8.6, .3, { a: 'right' });
    ['AFINACIÓN','FILTRO','RESON.','ATAQUE','CAÍDA','MEZCLA'].forEach((s, i) => text(s, 3.85 + (i%3)*2.75, i<3 ? -7.05-1.42+.12 : -4.15+1.62, .27, { a: 'center', ls: .03 }));
    text('TEMPO', 12.85, -2.53, .27, { a: 'center', ls: .03 });
    g.strokeStyle = ink; g.lineWidth = .05;
    for (let i = 0; i <= 24; i++) { const a = Math.PI * (.75 + 1.5*i/24), r = i % 4 ? 2.45 : 2.65; g.beginPath(); g.moveTo(12.85+2.32*Math.cos(a), -5.6+2.32*Math.sin(a)); g.lineTo(12.85+r*Math.cos(a), -5.6+r*Math.sin(a)); g.stroke(); }
    // faders
    const FP = [.9,-.4,.3,-1.1,.6,1.2,-.7,.1];
    ['OSC A','OSC B','RUIDO','SUB','ECO','SALA','GOLPE','SUMA'].forEach((s, i) => { const x = -12.95+3.7*i; text(s, x+.95, 1.75, .25, { ls: .03 });
      g.lineWidth = .035; for (let k=0;k<=8;k++){ const y=-1.55+k*.41; g.beginPath(); g.moveTo(x-.95,y); g.lineTo(x-(k%4?1.1:1.3),y); g.strokeStyle=ink; g.stroke(); }
      g.strokeStyle = v===0 ? bone : '#0b0b0b'; g.lineWidth=.07; g.beginPath(); g.moveTo(x-.7,.1+FP[i]); g.lineTo(x+.7,.1+FP[i]); g.stroke(); });
    // mandos
    g.lineCap = 'butt';
    [-2.2,-.6,-1.4,.4,-2.6,-.9].forEach((a, i) => { const x=3.85+(i%3)*2.75, y=i<3?-7.05:-4.15; g.strokeStyle=bone; g.lineWidth=.13; g.beginPath(); g.moveTo(x+.3*Math.cos(a),y+.3*Math.sin(a)); g.lineTo(x+.8*Math.cos(a),y+.8*Math.sin(a)); g.stroke(); });
    g.strokeStyle = bone; g.lineWidth=.2; g.beginPath(); g.moveTo(12.85+1.1*Math.cos(-1.1),-5.6+1.1*Math.sin(-1.1)); g.lineTo(12.85+1.85*Math.cos(-1.1),-5.6+1.85*Math.sin(-1.1)); g.stroke();
    // teclas
    for (let i=0;i<16;i++){ const x=-12.95+3.7*(i%8), z=i<8?4.3:7.6, beat=i%4===0, r=i===0||i===11; const col = r ? bone : (v===0 ? (beat?bone:'#0b0b0b') : (beat?'#0b0b0b':bone)); text(String(i+1).padStart(2,'0'), x-1.08, z-.62, .56, { w: 700, col, ls: -.02 }); }
    // pantalla
    g.save(); g.beginPath(); g.rect(-6.8,-8.4,8.4,5.6); g.clip();
    text('120.00', -6.45, -6.35, 1.75, { w: 700, col: bone, ls: -.07 }); text('BPM', -.55, -6.35, .4, { col: bone }); text('A—04', 1.25, -7.55, .34, { a:'right', col: red });
    g.strokeStyle=red; g.lineWidth=.06; g.beginPath(); for(let i=0;i<=420;i++){ const u=i/420,x=-6.45+7.7*u,y=-4.75+Math.sin(u*38)*Math.exp(-u*2.6)*.95+Math.sin(u*9)*.12; i?g.lineTo(x,y):g.moveTo(x,y);} g.stroke();
    for(let i=0;i<16;i++){ g.fillStyle=[0,3,6,8,11,14].includes(i)?bone:'#3a3836'; g.fillRect(-6.45+i*.486,-3.35,.36,.18); }
    g.restore(); return c;
  }

  async function render(src, shot, w, h, spp, onlyMask) {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const gl = cv.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' });
    if (!gl.getExtension('EXT_color_buffer_float') || !gl.getExtension('EXT_float_blend')) throw new Error('float no disponible');
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const P = gl.createProgram(); gl.attachShader(P, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}')); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, src)); gl.linkProgram(P);
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(P));
    gl.useProgram(P); const U = (n) => gl.getUniformLocation(P, n);
    const f1=(n,v)=>gl.uniform1f(U(n),v), f3=(n,v)=>gl.uniform3fv(U(n),v), i1=(n,v)=>gl.uniform1i(U(n),v);
    const s = { var: 0, rot: [0,0,0], pos: [0,0,0], two: null, wall: 1000, explode: 0, floorRough: .6, gobo: 0, envLo: [.25,.25,.25], envHi: [.55,.55,.55], strip: 1, aper: 0, ortho: 0, roll: 0, fov: 28, shift: [0,0], exposure: 1, ...shot };
    const dist = Math.hypot(...s.cam.map((c,i)=>c-s.tgt[i]));
    gl.uniform2f(U('uRes'), w, h); gl.uniform2fv(U('uShift'), s.shift);
    f3('uCam',s.cam); f3('uTgt',s.tgt); f1('uFov',s.fov*Math.PI/180); f1('uAper',s.aper); f1('uFocus',s.focus ?? dist); f1('uOrtho',s.ortho); f1('uRoll',s.roll);
    gl.uniformMatrix3fv(U('uRotA'),false,inv(s.rot)); f3('uPosA',s.pos); i1('uVarA',s.var);
    const b = s.two ?? { rot:[0,0,0], pos:[0,-500,0], var:0 }; gl.uniformMatrix3fv(U('uRotB'),false,inv(b.rot)); f3('uPosB',b.pos); i1('uVarB',b.var); i1('uTwo', s.two?1:0);
    f3('uBg',s.bg); f1('uWall',s.wall); f1('uExplode',s.explode); f1('uFloorRough',s.floorRough);
    f3('uLp',s.light.p); f3('uLu',s.light.u); f3('uLv',s.light.v); f3('uLe',s.light.e); f1('uGobo',s.gobo); gl.uniform2fv(U('uGoboOff'), s.goboOff ?? [0,0]); f3('uEnvLo',s.envLo); f3('uEnvHi',s.envHi); f1('uStrip',s.strip);
    [0,1].forEach((v) => { gl.activeTexture(gl.TEXTURE1+v); const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,decal(v)); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE); i1(v?'uDecB':'uDecA',1+v); });
    gl.activeTexture(gl.TEXTURE0); const A=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,A); gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,w,h);
    const F=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,F); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,A,0);
    gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); gl.enable(gl.SCISSOR_TEST);
    const TILE=800, tmp=new Float32Array(4);
    for(let n=0;n<spp;n++){ i1('uFrame',n+1); for(let y=0;y<h;y+=TILE) for(let x=0;x<w;x+=TILE){ gl.scissor(x,y,TILE,TILE); gl.drawArrays(gl.TRIANGLES,0,3); gl.readPixels(x,y,1,1,gl.RGBA,gl.FLOAT,tmp); } if(n%8===0) await new Promise(r=>setTimeout(r)); if(gl.isContextLost()) throw new Error('contexto perdido'); }
    const buf=new Float32Array(w*h*4); gl.readPixels(0,0,w,h,gl.RGBA,gl.FLOAT,buf);
    const tm=(x)=>{ x=Math.max(0,x*s.exposure); x = x<.7 ? x : .7+.3*(1-Math.exp(-(x-.7)/.3)); return 255*(x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055); };
    const out=document.createElement('canvas'); out.width=w; out.height=h; const g=out.getContext('2d'), im=g.createImageData(w,h), mk=onlyMask?g.createImageData(w,h):null;
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){ const a=((h-1-y)*w+x)*4,q=(y*w+x)*4; for(let c=0;c<3;c++) im.data[q+c]=tm(buf[a+c]/spp); im.data[q+3]=255; if(mk){ for(let c=0;c<3;c++) mk.data[q+c]=im.data[q+c]; mk.data[q+3]=255*buf[a+3]/spp; } }
    g.putImageData(im,0,0); const png=out.toDataURL('image/png'); let cut=null; if(mk){ g.clearRect(0,0,w,h); g.putImageData(mk,0,0); cut=out.toDataURL('image/png'); }
    gl.getExtension('WEBGL_lose_context').loseContext(); return { png, cut };
  }
  return { render };
})();
