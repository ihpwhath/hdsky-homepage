import{H as un,Hn as er,In as n,Ln as r}from"./app.js";import{a as i,c as a,n as o,o as s,t as c}from"./glass-gather-Dkqp4kXP.js";var l={colorful:{colors:[[255,201,21],[126,196,255],[180,40,230],[235,100,160],[255,176,122],[154,160,255],[127,217,238]],ahead:[255,122,182],behind:[90,190,255]},green:{colors:[[53,186,0],[140,235,90],[0,196,110],[190,250,130],[40,160,60],[110,225,160],[90,210,40]],ahead:[196,255,120],behind:[0,150,70]},ocean:{colors:[[40,120,255],[90,200,255],[20,80,200],[120,230,240],[60,150,255],[150,180,255],[0,180,220]],ahead:[150,230,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[255,200,80],[240,70,90],[255,170,120],[220,90,200],[255,120,80]],ahead:[255,220,120],behind:[200,60,160]},mono:{colors:[[240,240,245],[200,205,215],[255,255,255],[170,175,190],[225,228,235],[190,195,205],[245,245,250]],ahead:[255,255,255],behind:[160,165,180]}},u={colorful:{colors:[[255,186,0],[70,160,255],[180,40,230],[235,90,150],[255,140,80],[120,110,255],[40,190,220]],ahead:[235,90,150],behind:[70,160,255]},green:{colors:[[53,186,0],[40,160,60],[0,196,110],[90,210,40],[0,150,70],[60,200,120],[70,180,20]],ahead:[53,186,0],behind:[0,150,70]},ocean:{colors:[[40,120,255],[20,80,200],[60,150,255],[0,140,220],[30,70,220],[90,130,255],[0,160,230]],ahead:[60,150,255],behind:[30,70,220]},sunset:{colors:[[255,140,60],[255,90,120],[240,150,40],[240,70,90],[255,120,80],[220,90,200],[235,100,60]],ahead:[255,140,60],behind:[200,60,160]},mono:{colors:[[150,154,162],[120,124,134],[175,178,186],[105,109,118],[140,144,152],[165,168,176],[128,132,140]],ahead:[175,178,186],behind:[100,104,112]}},d={colour:.6,blur:.35,trail:.5};function f(e){return e.anticipation+Math.max(e.travel*.6,e.linger+e.rimFade,e.linger+e.hairlineLinger+e.hairlineFade,e.particleLife)}function p(e,t,n,r){let i=(e,t,n)=>{let r=1-e;return 3*r*r*e*t+3*r*e*e*n+e*e*e};return a=>{if(a<=0)return 0;if(a>=1)return 1;let o=0,s=1;for(let t=0;t<24;t++){let t=(o+s)/2;i(t,e,n)<a?o=t:s=t}return i((o+s)/2,t,r)}}var m=p(.22,1,.36,1),h=[.22,1,.36,1],g=m,_=p(.42,0,.58,1),v=(e,t,n)=>{let r=Math.min(Math.max((n-e)/(t-e),0),1);return r*r*(3-2*r)};function ee(){return{ox:0,oy:0,tilt:0,spine:0,radius:0,moved:0,squash:1,time:0,energy:0,swell:0,width:0,height:0,gravity:0,glow:0,clearRadius:0,hairClearRadius:0,rim:0,sparkle:0,flying:0,launched:!1,hasCleared:!1,ring:!1,sideways:!1,hold:0}}var te=1.4,ne=.22,y=.5,b=100,x=.45,S=.2,C=.55,w=new Float32Array(21),T=(e,t,n)=>{let r=Math.sin(e*t+n)*43758.5453;return r-Math.floor(r)};function re(e,t,n,r,i){let a=4*(Math.max(t/2-r,0)+Math.max(n/2-r,0)+.5*Math.PI*r),o=w;for(let t=0;t<7;t++){let n=T(t,12.9898,1.3),r=T(t,78.233,4.1),s=T(t,39.425,2.7),c=a*(t+.35*n)/7+e*(-22+44*r)*(1+2*i),l=a/7*(.2+.25*s),u=(.25+.3*i)*Math.sin(e*(1.1+1.2*n)*(1+i)+t*2.4);o[t*3]=c,o[t*3+1]=l,o[t*3+2]=(.2+2.6*r)*(1+u)}return o}var E=.22,ie=.3,D=(e,t,n)=>{let r=Math.sin(e*12.9898+t*78.233+n*37.719)*43758.5453;return r-Math.floor(r)};function ae(e,t,n,r,i={x:0,y:0,a:0}){let a=.5+.5*Math.sin(t.time*e.twinkleRate+e.phase),o=e.brightness*(.7+.3*a),s=Math.min(Math.max(r.particleSpread,0),1),c=n.x+n.w/2,l=n.y+n.h/2;if(!t.launched){let a=t.time/e.hop+e.hopOffset,s=Math.floor(a),u=a-s,d=v(0,.25,u)*(1-v(.55,1,u)),f=1-v(r.anticipation*.75,r.anticipation,t.time),p=t.sparkle*d*f*o*r.gatherDots;if(t.ring){let t=D(e.index,s,1)*2*Math.PI,a=Math.min(n.w,n.h)/2+r.particleGap+r.particleFlight,o=a+Math.max(r.particleReach-a,0)*D(e.index,s,2)-r.particleFlight*u*u;return i.x=c+Math.cos(t)*o,i.y=l+Math.sin(t)*o,i.a=p,i}let m=(t.sideways?n.h:n.w)/2,h=(t.sideways?n.w:n.h)/2,g=(D(e.index,s,1)*2-1)*(m+24),_=r.particleGap+r.particleFlight,ee=_+Math.max(r.particleReach-_,0)*D(e.index,s,2),te=Math.min(n.w,n.h)/2,ne=h+ee,y=Math.min(Math.max(g,-m+te),m-te),b=t.sideways?c+ne:c+g,x=t.sideways?l+g:l-ne,S=(t.sideways?c+h:c+y)-b,C=(t.sideways?l+y:l-h)-x,w=Math.max(Math.hypot(S,C),1),T=r.particleFlight*u*u;return i.x=b+S/w*T,i.y=x+C/w*T,i.a=p,i}let u=(1-v(e.life*.55,e.life,t.flying))*o,d=e.sway*Math.sin(e.swayRate*t.flying+e.phase)*Math.min(t.flying/.25,1);if(t.ring){let r=Math.min(n.w,n.h)/2,a=r+((t.radius-r)*e.pace+e.drift*t.flying)*s,o=Math.cos(e.heading),c=Math.sin(e.heading);return i.x=t.ox+o*a-c*d,i.y=t.oy+c*a+o*d,i.a=u,i}let f=Math.min(n.w,n.h)/2,p=1+E*t.moved*e.pace*s,m=e.column*(t.sideways?n.h:n.w)/2*p+d,h=(f+(t.radius-f)*e.pace*s)*(1-ie*e.column*e.column)+e.drift*t.flying*s,g=Math.cos(t.tilt),_=Math.sin(t.tilt);return i.x=t.ox+g*m+_*h,i.y=t.oy+_*m-g*h,i.a=u,i}function O(e){let t=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},[n,r,i]=[t(e[0]),t(e[1]),t(e[2])],a=Math.cbrt(.4122214708*n+.5363325363*r+.0514459929*i),o=Math.cbrt(.2119034982*n+.6806995451*r+.1073969566*i),s=Math.cbrt(.0883024619*n+.2817188376*r+.6299787005*i);return[.2104542553*a+.793617785*o-.0040720468*s,1.9779984951*a-2.428592205*o+.4505937099*s,.0259040371*a+.7827717662*o-.808675766*s]}var k=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,A=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`,j=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`,M=`#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`,N=`#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`,oe=`#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
uniform float uLight;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  // white particles on a dark surface, near-black on a light one
  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);
}`;function se(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function P(e,t,n){let r=e.createProgram();e.attachShader(r,se(e,e.VERTEX_SHADER,t)),e.attachShader(r,se(e,e.FRAGMENT_SHADER,n)),e.bindAttribLocation(r,0,`aPos`),e.bindAttribLocation(r,0,`aDot`),e.linkProgram(r);let i=new Map;return{p:r,loc:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}var F=[`uC0`,`uC1`,`uC2`,`uR0`,`uR1`,`uR2`],I=7;function L(e){return{w:e.naturalWidth||e.videoWidth||e.displayWidth||e.width||1,h:e.naturalHeight||e.videoHeight||e.displayHeight||e.height||1}}var R=class{canvas;gl;quad;dots;main;blur;copy;dot;beside;screens={content:null,revealed:null};blank=null;sizePt={w:1,h:1};farBlur=-1;field=new Float32Array(19);dotsSize=0;pal=new Float32Array(27);palKey=null;ahead=new Float32Array(3);behind=new Float32Array(3);alpha;ok;constructor(e,t={}){this.canvas=e,this.alpha=!!t.alpha;let n=e.getContext(`webgl2`,{antialias:!1,premultipliedAlpha:!0,alpha:this.alpha,depth:!1,stencil:!1,preserveDrawingBuffer:!1});this.ok=!!n,this.gl=n,n?(this.beside=n.getExtension(`KHR_parallel_shader_compile`),this.main=P(n,k,M),this.blur=P(n,k,A),this.copy=P(n,k,j),this.dot=P(n,N,oe),this.quad=n.createBuffer(),n.bindBuffer(n.ARRAY_BUFFER,this.quad),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),this.dots=n.createBuffer(),n.flush()):(this.quad=this.dots=null,this.main=this.blur=this.copy=this.dot=null,this.beside=null)}get compiled(){let e=this.beside;return!e||[this.main,this.blur,this.copy,this.dot].every(t=>this.gl.getProgramParameter(t.p,e.COMPLETION_STATUS_KHR))}check(){let e=this.gl;for(let{p:t}of[this.main,this.blur,this.copy,this.dot])if(e.getProgramParameter(t,e.LINK_STATUS))e.getUniformLocation(t,`uTex`);else{for(let n of e.getAttachedShaders(t)??[])if(!e.getShaderParameter(n,e.COMPILE_STATUS))throw Error(`shader: ${e.getShaderInfoLog(n)}`);throw Error(e.getProgramInfoLog(t)||(e.isContextLost()?`context lost`:`link`))}}get lost(){return!this.ok||this.gl.isContextLost()}get maxTextureSize(){return this.ok?this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE):0}has(e){return!!this.screens[e]}texture(e,t,n,r=!1){let i=this.gl,a=i.createTexture();return i.bindTexture(i.TEXTURE_2D,a),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n?i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,n):i.texImage2D(i.TEXTURE_2D,0,i.RGBA,e,t,0,i.RGBA,i.UNSIGNED_BYTE,null),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),r&&i.generateMipmap(i.TEXTURE_2D),a}target(e,t){let n=this.gl,r=this.texture(e,t),i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),{tex:r,fb:i,w:e,h:t}}drop(e){e&&(this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb))}quadDraw(e){let t=this.gl;t.useProgram(e.p),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}blurred(e,t,n,r,i){let a=this.gl,o=r*(t/this.sizePt.w),s=Math.max(1,Math.round(o/5)),c=Math.max(1,Math.round(t/s)),l=Math.max(1,Math.round(n/s)),u=i;u&&u.w===c&&u.h===l||(this.drop(u),u=this.target(c,l));let d=this.scratch(c,l);a.viewport(0,0,c,l),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,e),a.useProgram(this.copy.p),a.uniform1i(this.copy.loc(`uTex`),0),a.uniform1f(this.copy.loc(`uLod`),Math.log2(s)),this.quadDraw(this.copy);let f=o/s;return a.useProgram(this.blur.p),a.uniform1i(this.blur.loc(`uTex`),0),a.uniform1f(this.blur.loc(`uSigma`),Math.max(f,.01)),a.bindFramebuffer(a.FRAMEBUFFER,d.fb),a.bindTexture(a.TEXTURE_2D,u.tex),a.uniform2f(this.blur.loc(`uStep`),1/c,0),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,u.fb),a.bindTexture(a.TEXTURE_2D,d.tex),a.uniform2f(this.blur.loc(`uStep`),0,1/l),this.quadDraw(this.blur),a.bindFramebuffer(a.FRAMEBUFFER,null),u}scratches=new Map;scratch(e,t){let n=`${e}x${t}`,r=this.scratches.get(n);if(!r){for(let[e,t]of this.scratches){if(this.scratches.size<2)break;this.drop(t),this.scratches.delete(e)}r=this.target(e,t),this.scratches.set(n,r)}return r}setScreen(e,t,n,r,i=`content`){if(!this.ok)return;let a=this.gl,{w:o,h:s}=L(e);this.sizePt.w=t,this.sizePt.h=n;let c=this.screens[i];c&&(c.w!==o||c.h!==s)&&(this.dropScreen(c),c=null),c?(a.bindTexture(a.TEXTURE_2D,c.sharp),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(a.TEXTURE_2D,0,0,0,a.RGBA,a.UNSIGNED_BYTE,e),a.generateMipmap(a.TEXTURE_2D)):c={sharp:this.texture(o,s,e,!0),near:null,far:null,w:o,h:s},c.near=this.blurred(c.sharp,c.w,c.h,I,c.near),c.far=this.blurred(c.sharp,c.w,c.h,Math.max(r,I),c.far),this.screens[i]=c,this.farBlur=r}setSize(e,t){this.sizePt.w=Math.max(e,1),this.sizePt.h=Math.max(t,1)}clearScreen(e){this.ok&&(this.dropScreen(this.screens[e]),this.screens[e]=null)}dropScreen(e){e&&(this.gl.deleteTexture(e.sharp),this.drop(e.near),this.drop(e.far))}patchScreen(e,t,n,r){if(!this.ok)return;let i=this.screens[e];if(!i)return;let{w:a,h:o}=L(t);if(n<0||r<0||n+a>i.w||r+o>i.h)return;let s=this.gl;s.bindTexture(s.TEXTURE_2D,i.sharp),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texSubImage2D(s.TEXTURE_2D,0,n,r,s.RGBA,s.UNSIGNED_BYTE,t),s.generateMipmap(s.TEXTURE_2D)}reblur(e){if(!this.ok)return;let t=this.screens[e];t&&(t.near=this.blurred(t.sharp,t.w,t.h,I,t.near),t.far=this.blurred(t.sharp,t.w,t.h,Math.max(this.farBlur,I),t.far))}setBlur(e){if(this.ok&&e!==this.farBlur){this.farBlur=e;for(let t of[this.screens.content,this.screens.revealed])t&&(t.far=this.blurred(t.sharp,t.w,t.h,Math.max(e,I),t.far))}}clear(){if(!this.ok)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,this.canvas.width,this.canvas.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}blankTexture(){if(!this.blank){let e=this.gl;this.blank=e.createTexture(),e.bindTexture(e.TEXTURE_2D,this.blank),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST)}return this.blank}render(e,t,n,r,i={}){if(!this.ok)return;let a=this.screens.content;if(!a&&!this.alpha)return;if(!e&&this.alpha){this.clear();return}let o=i.same?a:this.screens.revealed??a,s=this.gl,c=this.canvas.width,l=this.canvas.height;s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,c,l),s.disable(s.BLEND);let u=this.main;s.useProgram(u.p);let d=a?null:this.blankTexture();for(let e=0;e<6;e++){let t=e<3?a:o,n=t?e%3==0?t.sharp:e%3==1?t.near.tex:t.far.tex:d;s.activeTexture(s.TEXTURE0+e),s.bindTexture(s.TEXTURE_2D,n),s.uniform1i(u.loc(F[e]),e)}s.uniform2f(u.loc(`uSize`),this.sizePt.w,this.sizePt.h),s.uniform2f(u.loc(`uPx`),c,l);let f=!!e;if(s.uniform1i(u.loc(`uLive`),+!!f),!e){s.uniform1i(u.loc(`uRevealed`),0),this.quadDraw(u);return}let p=a?Math.min(Math.max(i.gain??1,0),1):0,m=e.energy*p,h=e.gravity*p,g=this.field;g[0]=e.ox,g[1]=e.oy,g[2]=e.spine,g[3]=e.radius,g[4]=e.squash,g[5]=e.time,g[6]=m,g[7]=e.swell,g[8]=e.width,g[9]=e.height,g[10]=h,g[11]=e.glow,g[12]=e.clearRadius,g[13]=e.rim,g[14]=e.tilt,g[15]=+!!e.ring,g[16]=e.hold,g[17]=+!!e.launched,g[18]=e.hairClearRadius,s.uniform1fv(u.loc(`uF`),g);let _=m>0;s.uniform1i(u.loc(`uContent`),+!e.hasCleared),s.uniform1i(u.loc(`uRevealed`),+!!e.launched),s.uniform1i(u.loc(`uLens`),_||h>0?1:0),s.uniform1i(u.loc(`uSame`),i.same||o===a?1:0),s.uniform1i(u.loc(`uRound`),+!!i.round),s.uniform1f(u.loc(`uFloor`),Math.min(Math.max(i.floor??+!this.alpha,0),1)),s.uniform1f(u.loc(`uRelease`),Math.max(i.release??0,0)),s.uniform1f(u.loc(`uAmplitude`),t.amplitude),s.uniform1f(u.loc(`uLensWidth`),t.lensWidth),s.uniform1f(u.loc(`uAberration`),t.aberration),s.uniform1f(u.loc(`uBlur`),_?Math.max(t.blur,I):0),s.uniform1f(u.loc(`uBlurAhead`),t.blurAhead),s.uniform1f(u.loc(`uBlurBehind`),t.blurBehind),s.uniform1f(u.loc(`uNear`),I);let v=Math.min(t.palette.colors.length,9);if(this.palKey!==t.palette){this.palKey=t.palette;for(let e=0;e<v;e++)this.pal.set(O(t.palette.colors[e]),e*3);this.ahead.set(O(t.palette.ahead)),this.behind.set(O(t.palette.behind))}if(s.uniform3fv(u.loc(`uPal`),this.pal),s.uniform1i(u.loc(`uPalCount`),Math.max(v,1)),s.uniform3fv(u.loc(`uAhead`),this.ahead),s.uniform3fv(u.loc(`uBehind`),this.behind),s.uniform1f(u.loc(`uLead`),t.lead),s.uniform1f(u.loc(`uTail`),t.tail),s.uniform1f(u.loc(`uStrength`),t.strength),s.uniform1f(u.loc(`uRimWidth`),t.rimWidth),s.uniform1f(u.loc(`uRimSoftness`),t.rimSoftness),s.uniform1f(u.loc(`uCorner`),t.cornerRadius),s.uniform1f(u.loc(`uUneven`),t.rimUnevenness),s.uniform1f(u.loc(`uPulse`),t.rimPulse),s.uniform1f(u.loc(`uHairW`),t.hairlineWidth),s.uniform1f(u.loc(`uHairO`),t.hairlineOpacity),s.uniform1f(u.loc(`uHairWhite`),t.hairlineWhite),s.uniform1f(u.loc(`uLight`),+!!i.light),s.uniform3fv(u.loc(`uLumps`),n),this.quadDraw(u),r&&r.count>0){let e=this.dot;s.enable(s.BLEND),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(e.p),s.uniform2f(e.loc(`uSize`),this.sizePt.w,this.sizePt.h);let n=c/this.sizePt.w;s.uniform1f(e.loc(`uScale`),n),s.uniform1f(e.loc(`uLight`),+!!i.light),s.uniform1f(e.loc(`uPoint`),Math.ceil((t.particleSize+1)*n)+2),s.bindBuffer(s.ARRAY_BUFFER,this.dots),this.dotsSize<r.data.length&&(s.bufferData(s.ARRAY_BUFFER,r.data.byteLength,s.DYNAMIC_DRAW),this.dotsSize=r.data.length),s.bufferSubData(s.ARRAY_BUFFER,0,r.data,0,r.count*3),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,3,s.FLOAT,!1,0,0),s.drawArrays(s.POINTS,0,r.count),s.disable(s.BLEND)}}prime(e,t,n,r,i={}){if(!this.ok)return;let a=this.gl;a.enable(a.SCISSOR_TEST),a.scissor(0,0,1,1),this.render(e,t,n,r,i),a.disable(a.SCISSOR_TEST),this.clear(),a.flush()}dispose(){if(!this.ok)return;let e=this.gl;this.dropScreen(this.screens.content),this.dropScreen(this.screens.revealed),this.screens={content:null,revealed:null},this.blank&&e.deleteTexture(this.blank),this.blank=null;for(let e of this.scratches.values())this.drop(e);this.scratches.clear();for(let t of[this.main,this.blur,this.copy,this.dot])e.deleteProgram(t.p);e.deleteBuffer(this.quad),e.deleteBuffer(this.dots)}},ce=[`top`,`bottom`,`left`,`right`,`center`],le={look:`wave`,wave:{},letGo:240,from:`top`,colors:null,edge:0,tones:1,soft:0,dusk:0,wake:600,line:30,dots:.5,linger:.5,drag:.2,dragCurve:3,dragHaze:1,warm:3e3,gather:1500,hold:1.35,strike:1.8,sink:0,beat:0,snap:700,ripple:1,rippleRun:900,release:1200,run:1700,ramp:140,peek:.08,tight:15,curve:.4,alpha:1.1,brightness:1.8,dim:1.8,swell:.3,palette:{a:[.3868,.4775,.9051],b:[.3987,.2431,.0931],c:[.5,.5,.5],d:[.4333,.0268,.7671]}},ue=`
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`,de=200,et=[`pointerdown`,`wheel`,`keydown`],tt=`
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`,z=`
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`,B;function nt(){if(document.querySelector(`style[data-sweep-css]`))return;let e=document.createElement(`style`);e.setAttribute(`data-sweep-css`,``),e.textContent=ue,document.head.appendChild(e)}function rt(e){let t=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_ELEMENT),n=t.nextNode();for(;n;){let r=!0;if(!e.has(n)&&!n.hasAttribute(`data-glass-gather`)&&!n.hasAttribute(`data-sweep-band`)){let t=getComputedStyle(n),i=t.getPropertyValue(`view-transition-name`);i&&i!==`none`&&(n.setAttribute(`data-sweep-unnamed`,``),e.add(n)),r=t.display!==`none`}n=r?t.nextNode():V(t)}}function V(e){do if(e.nextSibling())return e.currentNode;while(e.parentNode());return null}function it(e){for(let t of e)t.removeAttribute(`data-sweep-unnamed`);e.clear()}var H,at=334836,ot=9e6,st={anticipation:0,pull:0,inhale:0,gatherGlow:0,gatherDots:0},U=()=>{};function ct(){U(),U=a(e=>an?!1:!e||q?!0:(H&&(H.renderer.clearScreen(`content`),H.renderer.clearScreen(`revealed`),H.canvas.height=1),B&&(B.canvas.height=1),!1),o)}var lt=e=>{let[t,n,r]=tn(e);return[t*255,n*255,r*255]},W=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ut=null;function dt({point:e,keep:t,under:r,span:i,above:a,work:o,change:s,S:c,from:w,colors:T,taken:E,engine:ie,w:D}){var O;an=!0;let k=t instanceof HTMLElement?t:null,A=k?.contains(document.activeElement)?document.activeElement:null;k&&(k.inert=!0);let j=()=>{k&&k.inert&&(k.inert=!1,A?.isConnected&&document.activeElement===document.body&&A.focus({preventScroll:!0}))},{canvas:M,renderer:N,pictures:oe}=D,se=document.documentElement,P=innerWidth,F=innerHeight,I=E?.lean.canvas.isConnected?E:null,L=!I,R=I?I.lean:L?null:sn(e,i,t,a),ce=I?.gather??0,le=I?.haze??0,ue=ln(t,e,c.sink,ce),tt=()=>c.beat>0?nn(c.beat):void 0,z=w===`center`,B=z?`center`:w===`left`||w===`right`?`horizontal`:`vertical`,nt=w===`right`,V=w===`top`,U=n(Math.sqrt(P*F/at),.6,2.2),dt=P/U,tn=F/U,K=function(e){let t={type:e,anticipation:.5,travel:2.28,launchGap:0,linger:-.35,rimFade:3.03,returnSpeed:1.45,pull:24,inhale:56,gatherGlow:.33,gatherDots:1,amplitude:34,lensWidth:150,aberration:.78,swell:22,blur:18,blurAhead:90,blurBehind:240,lead:130,tail:300,strength:.92,rimWidth:14,rimUnevenness:1,rimStrength:.82,rimSoftness:343,cornerRadius:62,rimPulse:.6,hairlineWidth:1.5,hairlineOpacity:.9,hairlineWhite:.95,hairlineLinger:.47,hairlineFade:3,orientation:.5,particleCount:64,particleSize:1.8,particleReach:150,particleFlight:30,particleGap:24,particleLife:2.19,particleSpread:1,palette:l.colorful};return e===`center`?{...t,anticipation:.25,travel:3.43,rimFade:2.51,hairlineLinger:.96,strength:.6,rimStrength:.6,aberration:0,gatherGlow:0,gatherDots:0,particleCount:89,particleLife:3.93,particleSpread:.64,palette:l.green,cornerRadius:48,pull:14.4,inhale:33.6,amplitude:20.4,lensWidth:90,swell:13.2,blur:10.8,blurAhead:54,blurBehind:144,lead:78,tail:180,rimSoftness:205.8,particleReach:90,particleFlight:18,particleGap:11}:t}(B),on=K;for(let[e,t]of Object.entries({...z&&!L?st:null,...c.wave}))typeof t==`number`&&Number.isFinite(t)&&(on[e]=t);K.palette=function(e,t){if(e){let[t,n,r,i]=[0,1,2,3].map(t=>lt(e[t%e.length]));return{colors:[n,r,t,i,n,W(r,i,.5),W(n,t,.5)],ahead:i,behind:t}}let r=e=>[0,1,2].map(r=>n(t.a[r]+t.b[r]*Math.cos(2*Math.PI*(t.c[r]*e+t.d[r])))*255);return{colors:[0,1,2,3,4,5,6].map(e=>r(e/7)),ahead:W(r(.2),[255,255,255],.45),behind:W(r(.7),[0,0,0],.3)}}(T,c.palette),K.cornerRadius=0,K.hairlineWidth/=Math.sqrt(U),K.particleSize/=Math.sqrt(U);let cn=function(e){if(!ut){let e=document.createElement(`canvas`);e.width=e.height=1,ut=e.getContext(`2d`,{willReadFrequently:!0})}if(!ut)return!1;ut.clearRect(0,0,1,1),ut.fillStyle=e,ut.fillRect(0,0,1,1);let[t,n,r]=ut.getImageData(0,0,1,1).data,i=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*i(t)+.7152*i(n)+.0722*i(r)>.3}(er(document.body)),q=cn?(O={...K},O.strength*=d.colour,O.rimStrength*=d.colour,O.hairlineOpacity*=d.colour,O.gatherGlow*=d.colour,O.blur*=d.blur,O.blurBehind*=d.trail,(K.palette===l.mono||K.palette===u.mono)&&(O.hairlineOpacity=0),O.palette=function(e){for(let t in l)if(l[t]===e)return u[t];return e}(K.palette),O):K,dn=f(q),tr=function(e){let t=[];for(let n=0;n<Math.round(e.particleCount);n++){let r=n+1,i=e=>r*e%1,a=i(.5497004779);t.push({index:r,column:(i(.7548776662)*2-1)*.92,heading:i(.7548776662)*2*Math.PI,pace:.35+.72*Math.sqrt(i(.8191725134)),drift:15+50*i(.6710436067),sway:3+11*i(.4142135624),swayRate:2.5+3.5*i(.7320508076),twinkleRate:8+12*i(.2360679775),phase:i(.6180339887)*2*Math.PI,life:e.particleLife*(.4+.6*i(.6457513111)),size:e.particleSize*(.55+.45*a*a),brightness:.3+.7*i(.6055512755),hop:.16+.14*i(.1231056256),hopOffset:i(.472135955)})}return t}(q),nr={data:new Float32Array(tr.length*3),count:0},J=ee(),Y={x:0,y:0,a:0},X=z&&r?.isConnected?r.getBoundingClientRect():null,rr=nt?P-e.x:e.x,ir=V?F-e.y:e.y,ar;if(z)ar=X&&X.width>0?{x:X.left,y:X.top,w:X.width,h:X.height}:{x:rr-29*U,y:ir-29*U,w:58*U,h:58*U};else if(B===`horizontal`){let e=F-48*U;ar={x:-20*U,y:(F-e)/2,w:40*U,h:e}}else{let e=P-48*U;ar={x:(P-e)/2,y:F-20*U,w:e,h:40*U}}let or={x:ar.x/U,y:ar.y/U,w:ar.w/U,h:ar.h/U},sr=Math.min(2,devicePixelRatio||1,Math.sqrt(ot/(P*F))),Z=Math.max(1,Math.round(P*sr)),Q=Math.max(1,Math.round(F*sr)),cr=e=>e.hasAttribute(`data-glass-skip`)||e===t,lr=(e,t)=>{let n=oe[e];n.isConnected||document.body.appendChild(n),(n.width!==Z||n.height!==Q)&&(n.width=Z,n.height=Q);let r=n.getContext(`2d`);return r?(r.setTransform(nt?-sr:sr,0,0,V?-sr:sr,nt?Z:0,V?Q:0),r.globalAlpha=1,r.fillStyle=er(document.body),r.fillRect(0,0,P,F),un(r,document.body,{origin:{left:0,top:0},region:{left:0,top:0,right:P,bottom:F},skip:cr}),N.setScreen(n,dt,tn,q.blur,t),!0):!1},ur=(e=0,t=0)=>{let n=J.radius-60;if(n<=0)return`none`;let r=[],i=(n,i)=>r.push(`${(n-e).toFixed(1)}px ${(i-t).toFixed(1)}px`);for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])i(e*P,t*F);let a=Math.cos(J.tilt),o=Math.sin(J.tilt);for(let e=0;e<=56;e++){let t=e/56*Math.PI*2,r=((Math.cos(t)>=0?J.spine:-J.spine)+n*Math.cos(t))/J.squash,s=n*Math.sin(t),c=(J.ox+a*r-o*s)*U,l=(J.oy+o*r+a*s)*U;i(nt?P-c:c,V?F-l:l)}return`polygon(evenodd, ${r.join(`, `)})`},dr=60+q.swell+12,$=`waiting`,ei=performance.now(),ti=0,ni=0,ri=0,ii=1,ai={gather:ce,haze:le},oi=!1,si=null,ci=null,li=new Set,ui=()=>{for(let e of D.cut??[])e.style.clipPath=``},di=()=>{let e=!!si&&!J.hasCleared;si?.skipTransition(),R?.end(),R=null,j(),e&&oi&&(oi=!1,lr(1,`content`))},ea=e=>{di(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&rn(e)},ta=()=>{si=null,ci?.cancel(),ci=null,ui();for(let e of et)removeEventListener(e,ea,!0);se.removeAttribute(`data-sweep`),it(li),t?.removeAttribute(`data-sweep-kept`),$===`run`&&di()},na=()=>{ri=performance.now(),ii=ai.gather,$=`run`},ra=e=>e.catch(()=>{}).then(()=>{di(),oi=!1,lr(0,`content`),requestAnimationFrame(na)}),ia=()=>{if($=`turn`,!function(e){if(e.sure)return!0;try{return e.renderer.check(),e.sure=!0}catch(t){return e.renderer.lost||(console.warn(`[sweep] the wave could not be made`,t),H=null),!1}}(D)){aa(),Promise.resolve().then(s).catch(()=>{});return}R?.still(),lr(0,`content`),M.width!==Z&&(M.width=Z),M.height!==Q&&(M.height=Q),M.style.width=`${P}px`,M.style.height=`${F}px`,M.style.transform=nt||V?`scale(${nt?-1:1}, ${V?-1:1})`:``,N.clear(),document.body.appendChild(M),rt(li),se.setAttribute(`data-sweep`,``),X&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{D.primed||N.prime(J,q,re(0,dt,tn,0,q.rimPulse),{data:new Float32Array(3),count:1}),D.primed=!0,e=Promise.resolve().then(s),(n=!await Promise.race([e.then(()=>!0,()=>!0),nn(de).then(()=>!1)]))||(oi=lr(1,`revealed`),rt(li))});si=r,r.finished.catch(()=>{}).then(ta),r.ready.then(()=>{if(n)r.skipTransition(),ra(e);else{if(X)try{ci=se.animate({opacity:[1,0]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`}),ci.pause()}catch{}for(let e of et)addEventListener(e,ea,{capture:!0,passive:!0});na()}},()=>void ra(e))},aa=()=>{R?.end(),R=null,ue.end(),si?.skipTransition(),ui(),N.lost||N.clear(),M.remove(),an=!1,ct(),j()};Promise.all([o,nn(L?0:c.gather)]).then(tt).then(()=>{ti=performance.now(),ni=ai.gather,$=`snap`},aa);let oa=X?Math.max(...[X.left,X.right].flatMap(e=>[X.top,X.bottom].map(t=>Math.hypot(e-(X.left+X.width/2),t-(X.top+X.height/2))))):0;return ie.drive(()=>{if(!an)return!1;let e=performance.now(),{gather:t,haze:r}=ai;if(L&&$===`snap`)return ia(),!0;if(L&&$===`waiting`)return!0;if($===`waiting`||$===`snap`){let i=n((e-ei)/(c.gather+c.beat));if(t=ce+Math.max(0,c.hold-ce)*G(i)*i,r=le,$===`snap`){let i=Math.max(c.strike,ni),a=i>0?c.snap*(1-ni/i):0,o=a>0?n((e-ti)/a):1;if(t=ni+(i-ni)*en(o),r=le+(1-le)*G(o),o>=1)return ai={gather:t,haze:r},R?.lean(t,r),ue.to(t),ia(),!0}}else if($===`run`){if(N.lost)return aa(),!1;let i=e-ri,a=n(i/(dn*1e3)),o=Math.max(0,1-Math.max(0,i-q.anticipation*1e3)/Math.max(1,c.letGo))**2;if(t=ii*o,r=Math.min(1,ii)*o,a>=1)return aa(),!1;if(function(e,t,n,r,i,a,o){let s=f(i),c=Math.min(Math.max(e,0),1)*s,l=c-i.anticipation,u=v(0,Math.max(i.anticipation,.001),c),d=Math.min(Math.max(l/i.travel,0),1),w=function(e){let t=e.easeX1??.22,n=e.easeY1??1,r=e.easeX2??.36,i=e.easeY2??1;return t===.22&&n===1&&r===.36&&i===1?m:((t!==h[0]||n!==h[1]||r!==h[2]||i!==h[3])&&(h=[t,n,r,i],g=p(Math.min(Math.max(t,0),1),n,Math.min(Math.max(r,0),1),i)),g)}(i)(d),T=i.type===`center`,re=i.type===`horizontal`,E=T?1:te,ie=t.x+t.w/2,D=t.y+t.h/2,ae=Math.min(t.w,t.h)/2,O=re?t.h:t.w,k=T?0:Math.max(0,O/2-ae),A=re?Math.PI/2:0,j=Math.cos(A),M=Math.sin(A),N=0*O/2*i.orientation,oe=0*i.orientation*x,se=A+oe,P=v(0,.45,w),F=Math.cos(se),I=Math.sin(se),L=0;for(let e=0;e<4;e++){let t=(e&1?n:0)-ie-N*j,i=(e&2?r:0)-D-N*M;L=Math.max(L,Math.hypot((F*t+I*i)*E,-I*t+F*i))}let R=L+(i.swell+60)*E,ce=1-v(S,C,d),le=ae+Math.max(i.launchGap,0),ue=l<0?le+i.inhale*(1-u):le+(R+b-le)*w,de=Math.min(y*Math.max(i.gatherGlow,0),1),et=ae-i.rimSoftness,tt=L+(i.rimSoftness+i.swell)*E,z=o??ee(),B=v(0,.1,w);return z.ox=ie+N*B*j,z.oy=D+N*B*M,z.tilt=A+oe*B,z.spine=k*(1-P),z.radius=ue,z.moved=w,z.squash=1+(E-1)*v(0,.5,w),z.time=c,z.energy=v(0,.05,d)*ce,z.swell=i.swell*v(0,.3,w),z.width=n,z.height=r,z.gravity=i.pull*u*(1-v(0,ne,l)),z.glow=l<0?de*u:(de+(1-de)*v(0,.07,d))*ce,z.clearRadius=et+(tt-et)*_((l-i.linger)/Math.max(i.rimFade,.01)),z.hairClearRadius=et+(tt-et)*_((l-i.linger-i.hairlineLinger)/Math.max(i.hairlineFade,.01)),z.rim=i.rimStrength*v(0,.1,d)*(1-v(.9,1,c/s)),z.sparkle=v(0,Math.max(i.anticipation,.001)*.35,c),z.flying=Math.max(l,0),z.launched=l>0,z.hasCleared=ue>R,z.ring=T,z.sideways=re,z.hold=T?ae:0,z}(a,or,dt,tn,q,null,J),si){if(J.hasCleared)di();else if(D.cut){D.cut[0].style.clipPath=ur();let e=R?.canvas.getBoundingClientRect();D.cut[1].style.clipPath=e?ur(e.left,e.top):``}ci&&(ci.currentTime=G(n((J.radius*U-oa-24)/(.3*F)))*1e3)}let s=0;for(let e of tr)ae(e,J,or,q,Y),Y.a<=.002||(nr.data[s*3]=Y.x,nr.data[s*3+1]=Y.y,nr.data[s*3+2]=Math.floor(e.size*10)+Math.min(Y.a,.999),s++);nr.count=s,N.setSize(dt,tn),N.setBlur(q.blur),N.render(J,q,re(a*dn,dt,tn,0,q.rimPulse),nr,{floor:0,gain:1,round:!0,same:!oi,light:cn,release:oi?dr:0})}return ai={gather:t,haze:r},R?.lean(t,r),ue.to(t),!0}),!0}var G=e=>e*e*(3-2*e),en=e=>1-(1-e)**3,tn=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t,16)||0;return[(n>>16)/255,(n>>8&255)/255,(n&255)/255]},nn=e=>new Promise(t=>setTimeout(t,e));function rn(e){let t=t=>{if(r(),t.target!==document.documentElement)return;let n=document.elementFromPoint(e.clientX,e.clientY);n instanceof HTMLElement&&n!==document.documentElement&&(t.stopImmediatePropagation(),n.closest(`a[href], button, input, select, textarea, summary, [tabindex]`)?.focus({preventScroll:!0}),n.click())},n=setTimeout(()=>r(),1500),r=()=>{clearTimeout(n),removeEventListener(`click`,t,!0)};addEventListener(`click`,t,!0)}function K({zone:e,along:t,lag:r,center:i,sideways:a,far:o}){let s=r+e,c=Math.ceil((s+e+1.5*t)/4),l=c*4,u=document.createElement(`canvas`);u.width=a?c:96,u.height=a?96:c;let d=u.getContext(`2d`);if(!d)return null;let f=d.createImageData(u.width,u.height);for(let t=0;t<96;t++){let l=n(((t+.5)/96-i)/.5,-1,1),d=s-r*l*l;for(let r=0;r<c;r++){let i=n(((r+.5)*4-d+e)/(2*e)),s=o?c-1-r:r;f.data[(a?t*u.width+s:s*u.width+t)*4+3]=Math.round(255*i*i*(3-2*i))}}d.putImageData(f,0,0);let p=u.toDataURL(`image/png`),m=new Image;return m.src=p,m.decode?.().catch(()=>{}),{url:p,length:l,crest:s,read:m}}var an=!1,on=()=>typeof document<`u`&&!document.hidden&&typeof document.startViewTransition==`function`&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches,sn=(e,t,n,r)=>s(e,{span:t??Math.min(innerWidth,innerHeight),keep:n,soft:cn(n),above:r,skip:n&&(e=>e===n)}),cn=e=>{if(!e?.hasAttribute(`data-sweep-keep`))return 0;let t=getComputedStyle(e);return Math.max(0,Math.min(parseFloat(t.paddingTop),parseFloat(t.paddingRight),parseFloat(t.paddingBottom),parseFloat(t.paddingLeft))||0)};function ln(e,t,n,r){let i=n>0&&e instanceof HTMLElement?e:null;if(!i)return{to:e=>{},end:()=>{}};let a=i.getBoundingClientRect(),o={origin:i.style.transformOrigin,transform:i.style.transform};return i.style.transformOrigin=`${t.x-a.left}px ${t.y-a.top}px`,{to:e=>void(i.style.transform=`scale(${(1/(1+n*c.pull*Math.max(0,e-r))).toFixed(4)})`),end:()=>{i.style.transformOrigin=o.origin,i.style.transform=o.transform}}}var q=null;function e({at:e,keep:t,under:a=t,span:o,above:s,tune:l,work:u,change:d,...f}){let p={...le,...l},m=f.from??p.from,h=f.colors===void 0?p.colors:f.colors,g=q;q=null;let _=on()&&!an?r():null,v=_&&p.look===`wave`?function(){if(H!==void 0)return H;H=null;let e=document.createElement(`canvas`);e.width=e.height=1;let t=new R(e,{alpha:!0});if(!t.ok)return null;e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`;let n=()=>{let e=document.createElement(`canvas`);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.style.cssText=`position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none`,e},r={canvas:e,renderer:t,pictures:[n(),n()],cut:null};e.addEventListener(`webglcontextlost`,()=>{e.remove();for(let e of r.pictures)e.remove();H=void 0}),nt();try{let e=document.createElement(`style`);e.setAttribute(`data-sweep-cut`,``),document.head.appendChild(e);let t=e.sheet;t&&(t.insertRule(`html[data-sweep]::view-transition-old(root) {}`,0),t.insertRule(`html[data-sweep]::view-transition-new(sweep-lean) {}`,1),r.cut=[t.cssRules[0],t.cssRules[1]])}catch{}return H=r,r}():null;if(_&&v)return dt({point:e,keep:t,under:a,span:o,above:s,work:u,change:d,S:p,from:m,colors:h?.length?h:null,taken:g,engine:_,w:v});_&&!g&&i();let ee=_&&function(){if(B!==void 0)return B;B=null;let e=document.createElement(`canvas`),t=e.getContext(`webgl`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1,stencil:!1});if(!t)return null;let n=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),r):null},r=n(t.VERTEX_SHADER,tt),i=n(t.FRAGMENT_SHADER,z),a=t.createProgram();if(!r||!i||!a)return null;if(t.attachShader(a,r),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS))return console.warn(`[sweep] the band shader failed to compile`,t.getShaderInfoLog(i)),null;t.useProgram(a),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let o=t.getAttribLocation(a,`a`);t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0);let s={};for(let e of`uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD`.split(`.`))s[e]=t.getUniformLocation(a,e);return e.setAttribute(`aria-hidden`,`true`),e.setAttribute(`data-glass-skip`,``),e.setAttribute(`data-sweep-band`,``),e.style.cssText=`position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0`,e.addEventListener(`webglcontextlost`,()=>{e.remove(),B=void 0}),nt(),B={canvas:e,gl:t,at:s,hue:Math.random()*.4,born:performance.now()}}();if(!_||!ee)return g?.lean.end(),!1;an=!0;let te=t instanceof HTMLElement?t:null,ne=te?.contains(document.activeElement)?document.activeElement:null;te&&(te.inert=!0);let{canvas:y,gl:b,at:x}=ee,S=document.documentElement,C=innerWidth,w=innerHeight,T=Math.min(2,devicePixelRatio||1),re=g?.lean.canvas.isConnected?g:null,E=re?re.lean:sn(e,o,t,s),ie=re?.gather??0,D=re?.haze??0,ae=ln(t,e,p.sink,ie),O=()=>p.beat>0?nn(p.beat):void 0,k=h?.length?h:null,A=m===`center`,j=m===`left`||m===`right`,M=m===`bottom`||m===`right`,N=p.wake>0&&!!k,oe=Math.max(.2,p.linger),se=N?oe:Math.max(.2,Math.sqrt(4.6/p.tight)),P=Math.hypot(Math.max(e.x,C-e.x),Math.max(e.y,w-e.y))/w,F=A?{start:0,end:P+se}:{start:-.2,end:1+se+p.curve},I=n(j?e.y/w:e.x/C),L=(e,t)=>{let n=M?1-t:t;return j?[n*C,e*w]:[e*C,n*w]},ue=(t,r=0,i=0)=>{let a=F.start+(F.end-F.start)*t,o=[],s=(e,t)=>o.push(`${(e-r).toFixed(1)}px ${(t-i).toFixed(1)}px`);if(A){for(let[e,t]of[[-.02,-.02],[1.02,-.02],[1.02,1.02],[-.02,1.02],[-.02,-.02]])s(e*C,t*w);for(let t=0;t<=48;t++){let n=t/48*Math.PI*2;s(e.x+Math.cos(n)*a*w,e.y+Math.sin(n)*a*w)}return`polygon(evenodd, ${o.join(`, `)})`}for(let e=0;e<=32;e++){let t=-.02+1.04*e/32,r=n((t-I)/.5,-1,1);s(...L(t,a-p.curve*r*r))}return s(...L(1.02,a+3)),s(...L(-.02,a+3)),`polygon(${o.join(`, `)})`},V=j?C:w,at=A?0:Math.max(0,p.soft)*.5*V/Math.sqrt(p.tight),ot=at>0?K({zone:at,along:V,lag:p.curve*V,center:I,sideways:j,far:M}):null,st=((A?P:1+p.curve+at/V)-F.start)/(F.end-F.start),U=Math.round(C*T),lt=Math.round(w*T);y.width!==U&&(y.width=U),y.height!==lt&&(y.height=lt),y.style.width=`${C}px`,y.style.height=`${w}px`,b.viewport(0,0,y.width,y.height),b.uniform2f(x.uRes,y.width,y.height),b.uniform1f(x.uTight,p.tight),b.uniform2f(x.uTravel,F.start,F.end),b.uniform1f(x.uHue,ee.hue),b.uniform1f(x.uBrightness,S.getAttribute(`data-theme`)===`dark`?p.dim:p.brightness),b.uniform1f(x.uSwell,p.swell),b.uniform1f(x.uCurve,p.curve),b.uniform1f(x.uCenter,I),b.uniform1f(x.uFrom,ce.indexOf(m)),b.uniform2f(x.uOrigin,e.x*T,e.y*T),b.uniform1f(x.uEdge,p.edge*T),b.uniform1f(x.uTones,p.tones),b.uniform1f(x.uWake,p.wake*T),b.uniform1f(x.uLine,Math.max(.5,p.line)*T),b.uniform1f(x.uDots,p.dots),b.uniform1f(x.uDpr,T),b.uniform1f(x.uLinger,oe);let W=A&&a?a.getBoundingClientRect():null,ut=()=>{let e=a?.isConnected?a.getBoundingClientRect():null;if(!a||!e||e.width<=0)return;let t=Math.min(e.width/2,e.height/2,parseFloat(getComputedStyle(a).borderTopLeftRadius)||0);b.uniform4f(x.uUnder,(e.left+e.width/2)*T,(e.top+e.height/2)*T,e.width/2*T,e.height/2*T),b.uniform1f(x.uUnderR,t*T)};b.uniform4f(x.uUnder,0,0,0,0),W&&ut();let cn=W?Math.max(Math.hypot(W.left-e.x,W.top-e.y),Math.hypot(W.right-e.x,W.top-e.y),Math.hypot(W.left-e.x,W.bottom-e.y),Math.hypot(W.right-e.x,W.bottom-e.y)):0,un=[(cn+24)/(F.end*w),(cn+24)/(F.end*w)+.3/F.end].map(e=>n(e,0,.98));if(b.uniform1f(x.uStops,+!!k),k)for(let e=0;e<4;e++)b.uniform3f(x[`uC${e}`],...tn(k[e%k.length]));let{a:dn,b:er,c:tr,d:nr}=p.palette;b.uniform3f(x.uPalA,dn[0],dn[1],dn[2]),b.uniform3f(x.uPalB,er[0],er[1],er[2]),b.uniform3f(x.uPalC,tr[0],tr[1],tr[2]),b.uniform3f(x.uPalD,nr[0],nr[1],nr[2]),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),document.body.appendChild(y);let J=p.hold>=p.strike,Y=`waiting`,X=performance.now(),rr=0,ir=0,ar=0,or=1,sr=1,Z={gather:ie,haze:D,progress:0,strength:0},Q=null,cr=[],lr=new Set,ur=()=>{Q?.skipTransition(),E?.end(),E=null},dr=e=>{ur(),e instanceof PointerEvent&&e.isPrimary&&e.button===0&&rn(e)},$=()=>{Q=null;for(let e of cr)e.cancel();cr=[];for(let e of et)removeEventListener(e,dr,!0);S.removeAttribute(`data-sweep`),it(lr),t?.removeAttribute(`data-sweep-kept`),Y===`run`&&ur()},ei=()=>{ar=performance.now(),or=Z.strength,sr=Z.gather,Y=`run`},ti=()=>{Y=`turn`,E?.still(),rt(lr),S.setAttribute(`data-sweep`,``),W&&t?.setAttribute(`data-sweep-kept`,``);let e=Promise.resolve(),n=!1,r=document.startViewTransition(async()=>{e=Promise.resolve().then(d),(n=!await Promise.race([e.then(()=>!0,()=>!0),nn(de).then(()=>!1)]))||rt(lr)});Q=r,r.finished.catch(()=>{}).then($),r.ready.then(()=>{if(n){r.skipTransition(),e.catch(()=>{}).then(()=>{ur(),requestAnimationFrame(ei)});return}let t=(e,t=0,n=0)=>{try{let r=S.animate({clipPath:[ue(0,t,n),ue(1,t,n)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});r.pause(),cr.push(r)}catch{}},i=(e,t=0,n=0)=>{if(!ot)return!1;try{let r=e=>{let r=(F.start+(F.end-F.start)*e)*V-ot.crest,i=M?V-r-ot.length:r;return j?`${(i-t).toFixed(1)}px ${-n}px`:`${-t}px ${(i-n).toFixed(1)}px`},i=j?`${ot.length}px ${w}px`:`${C}px ${ot.length}px`,a=`url("${ot.url}")`,o=S.animate({maskImage:[a,a],maskSize:[i,i],maskRepeat:[`no-repeat`,`no-repeat`],maskPosition:[r(0),r(1)]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:e});return o.pause(),cr.push(o),!0}catch{return!1}},a=(e,n=0,r=0)=>void(i(e,n,r)||t(e,n,r));a(`::view-transition-old(root)`);let o=E?.canvas.getBoundingClientRect();if(o&&a(`::view-transition-new(sweep-lean)`,o.left,o.top),W)try{let e=S.animate({opacity:[1,1,0,0],offset:[0,un[0],un[1],1]},{duration:1e3,fill:`both`,easing:`linear`,pseudoElement:`::view-transition-old(sweep-keep)`});e.pause(),cr.push(e)}catch{}for(let e of et)addEventListener(e,dr,{capture:!0,passive:!0});ei()},()=>e.catch(()=>{}).then(()=>{ur(),ei()}))},ni=()=>{E?.end(),E=null,ae.end(),Q?.skipTransition(),y.remove(),an=!1,ct(),te&&(te.inert=!1,ne?.isConnected&&document.activeElement===document.body&&ne.focus({preventScroll:!0}))};return Promise.all([u,nn(p.gather)]).then(O).then(()=>{rr=performance.now(),ir=Z.gather,Y=`snap`},ni),_.drive(()=>{if(!an)return!1;let e=performance.now(),{gather:t,haze:r,progress:i,strength:a}=Z,o={along:0,ring:0};if(Y===`waiting`||Y===`snap`){let o=n((e-X)/(p.gather+p.beat));if(t=ie+Math.max(0,p.hold-ie)*G(o)*o,r=J?Math.max(D,Math.min(1,t)):D,a=(J?1:.55)*G(o),i=p.peek*G(o),Y===`snap`){let i=Math.max(p.strike,ir),o=i>0?p.snap*(1-ir/i):0,s=o>0?n((e-rr)/o):1;t=ir+(i-ir)*en(s),r=D+(1-D)*G(s),a=Math.max(a,G(s)),s>=1&&ti()}}else if(Y===`run`){let s=e-ar,l=n(s/p.run),u=Math.max(0,1-s/p.release)**2;t=sr*u,r=Math.min(1,sr)*u;let d=p.rippleRun>0?n(s/p.rippleRun):1;o={along:c.peek+(1-c.peek)*(1-(1-d)**2.4),ring:p.ripple*(1-d)**1.2*G(n(s/p.ramp))},i=p.peek+(1-p.peek)*(1-(1-l)**2.4),a=(N?1-G(n((l-.7)/.3)):(1-l)**1.2)*(or+(1-or)*G(n(s/p.ramp)));for(let e of cr)e.currentTime=n(i)*1e3;if(Q&&i>=st&&ur(),l>=1)return ni(),!1}return Z={gather:t,haze:r,progress:i,strength:a},E?.lean(t,r),ae.to(t),E?.ripple(o.along,o.ring),b.uniform1f(x.uTime,(e-ee.born)/1e3),b.uniform1f(x.uProgress,i),b.uniform1f(x.uAlpha,n(a*p.alpha,0,1.5)),b.uniform1f(x.uUnderA,Y===`run`?(e=>1-G(n((e-un[0])/Math.max(.001,un[1]-un[0]))))(i):1),b.uniform1f(x.uDusk,n(p.dusk)*n(t)),W&&ut(),b.clear(b.COLOR_BUFFER_BIT),b.drawArrays(b.TRIANGLE_STRIP,0,4),!0}),!0}var dn=e=>e.closest(`[data-glass-value]`)??e;function t(e,t=le.from){let n=dn(e),r=n.getBoundingClientRect(),i=t===`center`&&n.matches(`[data-glass-value], [role="slider"]`),a={x:i?r.right-r.height/2:r.left+r.width/2,y:r.top+r.height/2},o=0;for(let e of document.querySelectorAll(`[data-sweep-above]`))o=Math.max(o,e.getBoundingClientRect().bottom);let s=o<a.y?o:0,l=t===`top`?{x:a.x,y:s}:t===`bottom`?{x:a.x,y:innerHeight}:t===`left`?{x:0,y:a.y}:t===`right`?{x:innerWidth,y:a.y}:a,u=t===`center`&&o<a.y?(a.y-o)/c.reach:1/0,d=i&&n.querySelector(`[data-glass-slide="disc"]`)||n;return{at:l,keep:n.closest(`[data-sweep-keep]`)??n,under:d,span:Math.min(innerWidth,innerHeight,u),above:s,from:t}}export{t as sweepFrom,e as sweepPage};