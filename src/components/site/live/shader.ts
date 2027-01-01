export const TRAIL = 8

export const VERTEX = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`

/**
 * The brand gradient as a liquid. It samples a small smooth copy of the original artwork, bends it with slow
 * currents and with the pointer's wake.
 */
export const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr, uTime, uLight, uPast, uScroll;
uniform sampler2D uDark, uPale;
uniform vec4 uTrail[${TRAIL}];
out vec4 o;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float lum(vec3 c){ return dot(pow(c, vec3(2.2)), vec3(.2126, .7152, .0722)); }

// Bicubic in four taps: the 96px source stays perfectly smooth at any screen size.
vec3 soft(sampler2D t, vec2 uv){
  vec2 s = vec2(96.), p = uv*s - .5, f = fract(p); p -= f;
  vec2 w0 = (1.-f)*(1.-f)*(1.-f)/6., w1 = (4. - 6.*f*f + 3.*f*f*f)/6., w3 = f*f*f/6., w2 = 1.-w0-w1-w3;
  vec2 g0 = w0+w1, g1 = w2+w3, h0 = (p - .5 + w1/g0)/s, h1 = (p + 1.5 + w3/g1)/s;
  return g0.y*(g0.x*texture(t, vec2(h0.x,h0.y)).rgb + g1.x*texture(t, vec2(h1.x,h0.y)).rgb)
       + g1.y*(g0.x*texture(t, vec2(h0.x,h1.y)).rgb + g1.x*texture(t, vec2(h1.x,h1.y)).rgb);
}
vec3 field(vec2 uv){ return mix(soft(uDark, uv), soft(uPale, uv), uLight); }

vec2 flow(vec2 uv){
  float t = uTime;
  vec2 c = uv - .5;
  float a = .55*sin(uScroll*.55) + .07*sin(t*.11);
  c = mat2(cos(a), -sin(a), sin(a), cos(a)) * c;
  vec2 n = vec2(noise(uv*2.3 + vec2(t*.10, -t*.07)), noise(uv*2.3 + vec2(7.1 - t*.08, 3.7 + t*.09))) - .5;
  vec2 m = vec2(noise(uv*5. + n*3. + t*.12), noise(uv*5. - n*3. - t*.11 + 9.)) - .5;
  return c + .5 + n*.26 + m*.07;
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y*uDpr - gl_FragCoord.y)/uDpr;
  vec2 push = vec2(0.);
  for (int i = 0; i < ${TRAIL}; i++){ vec2 d = p - uTrail[i].xy; push += uTrail[i].zw * exp(-dot(d,d)/(150.*150.)); }
  push = push / (1. + length(push)/110.);
  float s = max(uRes.x, uRes.y);
  vec2 uv = vec2((p.x - uRes.x*.5)/s + .5, (p.y - (uRes.y - s)*.62)/s) - push/s*1.5;
  vec2 f = flow(uv);
  vec3 c = field(f);

  // Reading limits. Dark never gets brighter, and light never darker, than the text above it allows.
  float right = smoothstep(.50, .78, p.x/uRes.x), L = lum(c);
  float top = mix(mix(.068, .165, right), .068, uPast);
  vec3 dk = c * pow(min(1., top/max(L, .0001)), 1./2.2);
  float edge = smoothstep(.93, 1., p.x/uRes.x) * step(900., uRes.x);
  float low = mix(mix(.56, mix(.31, .14, edge), right), .74, uPast);
  // The top-left corner has no text at rest, so red can be red there. It lifts as soon as the title scrolls toward it.
  float corner = (1. - smoothstep(.07, .27, p.y/uRes.y)) * (1. - smoothstep(.16, .42, p.x/uRes.x)) * (1. - smoothstep(.02, .12, uScroll)) * (1. - uPast);
  low = mix(low, .17, corner);
  float warm = smoothstep(-.12, .12, c.r - c.b);
  vec3 lift = mix(mix(vec3(.26, .66, 1.), vec3(.62, .86, 1.), uPast), vec3(1., mix(.66, .80, uPast), mix(.34, .66, uPast)), warm);
  float need = clamp((low - L)/max(dot(lift, vec3(.2126, .7152, .0722)) - L, .0001), 0., 1.);
  // Lifting toward a clear sky or a warm peach, never plain white, keeps blues from turning lavender and reds pink.
  vec3 lt = pow(mix(pow(c, vec3(2.2)), lift, need), vec3(1./2.2));
  // Past the hero, white leads in the light theme the way black leads in the dark one.
  lt = mix(lt, vec3(1.), uPast * (1. - smoothstep(.18, .80, 1. - min(c.r, min(c.g, c.b)))));
  c = mix(dk, lt, uLight);

  c += (hash(gl_FragCoord.xy*.7 + fract(uTime)*3.) - .5) * mix(.030, .014, uLight);
  o = vec4(c, 1.);
}`
