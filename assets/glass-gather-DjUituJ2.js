import{Fn as e,In as t,V as n,Vn as r}from"./app.js";var i={span:420,reach:1.15,in:360,release:220,run:1100,ramp:140,ringIn:120,peek:.08,tight:28,pull:.16,falloff:.45,haze:16,crest:22,trough:8,wake:14,split:2},a=120,o=`#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,s=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px
uniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    // (A box of room around what was pressed lets the picture go softly, over its room: light
    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)
    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`,c=.19,l,u=!1,d;function f(){if(d!==void 0)return d;d=null;let e=document.createElement(`canvas`);e.width=e.height=1;let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1}),n=document.createElement(`canvas`),r=n.getContext(`2d`);if(!t||!r)return null;let i=t.getExtension(`KHR_parallel_shader_compile`),a=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},c=a(t.VERTEX_SHADER,o),f=a(t.FRAGMENT_SHADER,s),p=t.createProgram();return!c||!f||!p?null:(t.attachShader(p,c),t.attachShader(p,f),t.linkProgram(p),t.flush(),e.addEventListener(`webglcontextlost`,()=>{b?.end(),l=d=u?null:void 0}),d={canvas:e,gl:t,picture:n,ctx:r,program:p,shaders:[c,f],finished:()=>!i||!!t.getProgramParameter(p,i.COMPLETION_STATUS_KHR)})}function p(){if(l!==void 0)return l;l=null;let e=f();if(!e)return null;let{canvas:t,gl:n,picture:r,ctx:i,program:a}=e;if(!n.getProgramParameter(a,n.LINK_STATUS)){for(let t of e.shaders)n.getShaderParameter(t,n.COMPILE_STATUS)||console.warn(`[liquid-glass] gather shader failed to compile`,n.getShaderInfoLog(t));return null}n.useProgram(a),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);let o=n.getAttribLocation(a,`aPos`);n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0),n.uniform1i(n.getUniformLocation(a,`uPage`),0);let s={};for(let e of[`uRes`,`uDpr`,`uO`,`uSpan`,`uReach`,`uScale`,`uGather`,`uHaze`,`uFront`,`uWidth`,`uRing`,`uLean`,`uWave`,`uSplit`,`uKeep`,`uKeepR`,`uKeepSoft`])s[e]=n.getUniformLocation(a,e);return t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`data-glass-skip`,``),t.setAttribute(`data-glass-gather`,``),t.style.cssText=`position:fixed;z-index:2147482999;pointer-events:none;margin:0`,l={canvas:t,gl:n,at:s,tex:null,tw:0,th:0,picture:r,ctx:i}}var m={wait:2e3,again:100,calm:1e3,most:4e3},h=[`pointermove`,`pointerdown`,`touchmove`,`wheel`,`scroll`,`keydown`];function g(e,t=0){let n=0,r=0,i=0,a=performance.now(),o=new AbortController,s=()=>{window.clearTimeout(n),r&&cancelIdleCallback(r),o.abort()},c=t=>{if(document.hidden)return addEventListener(`visibilitychange`,u,{once:!0,signal:o.signal});let n=performance.now();e((!t||t.timeRemaining()>20||n-i>m.most)&&n-a>m.calm)?l(m.again):s()},l=e=>{n=window.setTimeout(()=>{typeof requestIdleCallback==`function`?r=requestIdleCallback(c,{timeout:2e3}):c()},e)},u=()=>{i=performance.now()+t,l(t)};for(let e of h)addEventListener(e,()=>void(a=performance.now()),{capture:!0,passive:!0,signal:o.signal});return u(),s}function _({gl:e,tex:t}){t||(e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,1,1)),e.viewport(0,0,1,1),e.drawArrays(e.TRIANGLES,0,3),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.flush()}function v(){return g(e=>{if(l!==void 0||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return!1;let t=f();if(!t)return!1;if(!e||!t.finished())return!0;let n=p();return n&&_(n),!1},m.wait)}var y=null,ee=[`scroll`,`load`,`input`,`change`,`toggle`,`pointerover`,`pointerdown`,`focusin`,`focusout`,`keydown`,`animationstart`,`transitionrun`,`fullscreenchange`],b=null,x=1e4,S=()=>{},C=e=>e*e*(3-2*e);function w(o,s,u,d,f){if(!T())return null;let m=t(),h=p();if(!m||!h)return null;let{canvas:_,gl:v,at:C,picture:w,ctx:E}=h,D=Math.max(120,s.span??i.span),O=D*i.reach,k=Math.max(0,Math.floor(o.x-O)),A=Math.max(0,Math.ceil(s.above??0),Math.floor(o.y-O)),j=Math.min(innerWidth,Math.ceil(o.x+O)),M=Math.min(innerHeight,Math.ceil(o.y+O)),N=j-k,P=M-A;if(N<8||P<8)return null;let F=Math.min(2,devicePixelRatio||1),te=b?.gather??0;b?.end();let I=e=>e.hasAttribute(`data-glass-skip`)||!!s.skip?.(e),L=!1,ne=()=>{L||f?.(),L=!0,y?.drop()},R=()=>{L=!1,E.setTransform(F,0,0,F,0,0),E.fillStyle=r(document.body),E.fillRect(0,0,N,P),n(E,document.body,{origin:{left:k,top:A},region:{left:k,top:A,right:j,bottom:M},skip:I,onStale:ne}),v.texSubImage2D(v.TEXTURE_2D,0,0,0,v.RGBA,v.UNSIGNED_BYTE,w),v.generateMipmap(v.TEXTURE_2D)},z=()=>document.getAnimations().some(e=>{if(e.playState!==`running`)return!1;let t=e.effect?.target;if(!t)return!1;for(let e=t;e;e=e.parentElement)if(I(e))return!1;let n=t.getBoundingClientRect();return n.width>0&&n.height>0&&n.right>k&&n.left<j&&n.bottom>A&&n.top<M}),B=Math.round(N*F),V=Math.round(P*F);for(let e of[w,_])e.width!==B&&(e.width=B),e.height!==V&&(e.height=V);_.style.left=`${k}px`,_.style.top=`${A}px`,_.style.width=`${N}px`,_.style.height=`${P}px`,v.viewport(0,0,_.width,_.height),v.activeTexture(v.TEXTURE0);let H=[k,A,N,P,F,scrollX,scrollY,r(document.body)].join(),re=!f&&!!h.tex&&y?.key===H&&y.keep===s.keep&&y.fresh()&&!z();y?.drop(),!h.tex||h.tw!==w.width||h.th!==w.height?(h.tex&&v.deleteTexture(h.tex),h.tex=v.createTexture(),v.bindTexture(v.TEXTURE_2D,h.tex),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR_MIPMAP_LINEAR),v.texStorage2D(v.TEXTURE_2D,Math.floor(Math.log2(Math.max(w.width,w.height)))+1,v.RGBA8,w.width,w.height),h.tw=w.width,h.th=w.height):v.bindTexture(v.TEXTURE_2D,h.tex),re||R(),f&&!L&&!z()&&![...document.querySelectorAll(`video, canvas`)].some(e=>e!==_&&!s.keep?.contains(e)&&!e.closest(`[data-glass-skip]`))&&function(e,t,n){let r=e=>{let r=e instanceof Element?e:e instanceof Node?e.parentElement:null;for(;r;r=r.parentElement)if(r===t||n(r))return!1;return!0},i=e=>e.some(e=>e.type===`attributes`&&e.attributeName?.startsWith(`data-glass`)||e.type===`childList`&&[...e.addedNodes,...e.removedNodes].every(e=>e instanceof Element&&e.hasAttribute(`data-glass-skip`))?!1:r(e.target)),a=new AbortController,o=()=>{s.disconnect(),a.abort(),y===c&&(y=null)},s=new MutationObserver(e=>void(i(e)&&o())),c={key:e,keep:t,fresh:()=>!i(s.takeRecords()),drop:o};s.observe(document.documentElement,{subtree:!0,childList:!0,characterData:!0,attributes:!0});for(let e of ee)addEventListener(e,e=>void(r(e.target)&&o()),{capture:!0,passive:!0,signal:a.signal});document.fonts?.addEventListener(`loadingdone`,o,{signal:a.signal}),y=c}(H,s.keep,I);let U=performance.now(),W=e(D/600,.25,1),ie=.5*O/Math.sqrt(i.tight);v.uniform2f(C.uRes,N,P),v.uniform1f(C.uDpr,F),v.uniform2f(C.uO,o.x-k,o.y-A),v.uniform1f(C.uSpan,D),v.uniform1f(C.uReach,O),v.uniform1f(C.uScale,W),v.uniform1f(C.uWidth,ie);let G=i.pull,ae=i.falloff*D,oe=(s.haze??i.haze)*W;v.uniform2f(C.uLean,G,i.falloff),v.uniform4f(C.uWave,s.haze??i.haze,i.crest,i.trough,i.wake),v.uniform1f(C.uSplit,i.split);let se=s.keep&&parseFloat(getComputedStyle(s.keep).borderTopLeftRadius)||0,ce=Math.max(0,s.soft??0),K=``,q=()=>{let e=s.keep?.getBoundingClientRect(),t=e?`${e.left},${e.top},${e.width},${e.height}`:``;if(!e||t===K)return;K=t,v.uniform4f(C.uKeep,e.left+e.width/2-k,e.top+e.height/2-A,e.width/2,e.height/2),v.uniform1f(C.uKeepR,Math.min(e.width/2,e.height/2,se));let n=s.keep instanceof HTMLElement&&s.keep.offsetWidth?e.width/s.keep.offsetWidth:1;v.uniform1f(C.uKeepSoft,ce*n)};v.uniform4f(C.uKeep,0,0,0,0),v.uniform1f(C.uKeepR,0),v.uniform1f(C.uKeepSoft,0),q();let le=performance.now(),J=!1,Y=()=>{},X=()=>{J||(J=!0,Y(),removeEventListener(`scroll`,Z,{capture:!0}),removeEventListener(`resize`,X),_.remove(),b===Q&&(b=null),f||(S(),l&&(S=g(e=>!l||b||y?!1:!e||(l.gl.deleteTexture(l.tex),l.tex=null,l.canvas.height=1,!1),x))))},Z=()=>{d?.()||X()},Q={end:X,gather:te};b=Q;let $=!0;return addEventListener(`scroll`,Z,{capture:!0,passive:!0}),addEventListener(`resize`,X),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),document.body.appendChild(_),Y=m.drive(()=>{if(J)return!1;let e=performance.now();d?.()||(L?R():e-U>=a&&(U=e,z()&&R())),s.keep?.isConnected&&!d?.()&&q();let t=u(e-le,te,O);if(!t)return X(),!1;Q.gather=t.gather;let n=t.ring>0?O:function(e,t,n,r){let i=r=>r*e*Math.exp(-r/n)+t*Math.exp(-2*r/n);if(e*n/Math.E+t*Math.exp(-96/n)<c)return 0;if(i(r)>=c)return r;let a=Math.min(n,r);if(i(a)<c)return a;let o=r;for(let e=0;e<24;e++){let e=(a+o)/2;i(e)>=c?a=e:o=e}return o}(Math.abs(t.gather)*G,Math.abs(t.haze)*oe,ae,O);if(n<=0)return $||($=!0,v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT)),!0;$=!1,v.uniform1f(C.uGather,t.gather),v.uniform1f(C.uHaze,t.haze),v.uniform1f(C.uFront,t.front),v.uniform1f(C.uRing,t.ring),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT);let r=Math.max(0,Math.floor((o.x-k-n-1)*F)),i=Math.min(_.width,Math.ceil((o.x-k+n+1)*F)),l=Math.max(0,Math.floor((o.y-A-n-1)*F)),f=Math.min(_.height,Math.ceil((o.y-A+n+1)*F)),p=i-r<_.width||f-l<_.height;return p&&(v.enable(v.SCISSOR_TEST),v.scissor(r,_.height-f,Math.max(0,i-r),Math.max(0,f-l))),v.drawArrays(v.TRIANGLES,0,3),p&&v.disable(v.SCISSOR_TEST),!0}),{end:X,canvas:_}}function T(){return typeof window>`u`||document.hidden||matchMedia(`(prefers-reduced-motion: reduce)`).matches||!t()?!1:(u=!0,!!p())}function E(t,n={}){let r=1,a=w(t,n,(t,n,a)=>{if(t<i.in){let e=t/i.in;return r=n+(1-n)*C(e)*e,{gather:r,haze:r,front:0,ring:0}}let o=t-i.in,s=e(o/i.run);if(s>=1)return null;let c=r*Math.max(0,1-o/i.release)**2;return{gather:c,haze:c,front:(i.peek+(1-i.peek)*(1-(1-s)**2.4))*a,ring:(1-s)**1.2*C(e(o/i.ramp))*C(e(o/i.ringIn))}});return a&&a.end}var D=()=>{let e=f();return!e||e.finished()},O=2;function k(t,n={}){let r=0,i=0,a=0,o=0,s=!1,c=w(t,n,(e,t,n)=>({gather:r,haze:i,front:a*n,ring:o}),()=>s);return c&&{lean:(t,n=t)=>{r=e(t,0,O),i=e(n)},ripple:(t,n)=>{a=e(t),o=e(n,0,O)},still:()=>void(s=!0),end:c.end,canvas:c.canvas}}export{D as a,g as c,E as i,x as n,k as o,T as r,v as s,i as t};