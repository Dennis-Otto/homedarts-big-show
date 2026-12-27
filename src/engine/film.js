/*
 * The film in the camera: the world is drawn with the light that it really has, far above white, and
 * this file makes a picture of it as a lens and a film would: glow, streaks, depth, grain, a dark edge,
 * and the shock that runs through the air when something lands.
 */
import {
  ClampToEdgeWrapping,
  DepthTexture,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoBlending,
  AdditiveBlending,
  OrthographicCamera,
  PlaneGeometry,
  RawShaderMaterial,
  Scene,
  UnsignedIntType,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  GLSL3,
} from "three";

const VERTEX = /* glsl */ `
  in vec3 position; out vec2 v;
  void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
const HEAD = /* glsl */ `precision highp float; in vec2 v; out vec4 color; uniform sampler2D map; uniform vec2 texel;`;

// Thirteen looks at the larger picture: nothing flickers, however small a light is.
const DOWN = /* glsl */ `${HEAD} uniform float first;
  vec3 at(float x, float y) { return texture(map, v + texel * vec2(x, y)).rgb; }
  float bright(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
  void main() {
    vec3 a = at(-2., 2.), b = at(0., 2.), c = at(2., 2.), d = at(-2., 0.), e = at(0., 0.), f = at(2., 0.), g = at(-2., -2.), h = at(0., -2.), i = at(2., -2.);
    vec3 j = at(-1., 1.), k = at(1., 1.), l = at(-1., -1.), m = at(1., -1.);
    if (first > .5) {
      vec3 p = (j + k + l + m) * .25, q = (a + b + d + e) * .25, r = (b + c + e + f) * .25, s = (d + e + g + h) * .25, t = (e + f + h + i) * .25;
      float wp = .5 / (1. + bright(p)), wq = .125 / (1. + bright(q)), wr = .125 / (1. + bright(r)), ws = .125 / (1. + bright(s)), wt = .125 / (1. + bright(t));
      color = vec4(min((p * wp + q * wq + r * wr + s * ws + t * wt) / (wp + wq + wr + ws + wt), vec3(60.)), 1.);
    } else color = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.);
  }`;
const UP = /* glsl */ `${HEAD} uniform float share;
  void main() {
    vec3 s = texture(map, v).rgb * 4.;
    s += (texture(map, v + vec2(texel.x, 0.)).rgb + texture(map, v - vec2(texel.x, 0.)).rgb + texture(map, v + vec2(0., texel.y)).rgb + texture(map, v - vec2(0., texel.y)).rgb) * 2.;
    s += texture(map, v + texel).rgb + texture(map, v - texel).rgb + texture(map, v + vec2(texel.x, -texel.y)).rgb + texture(map, v + vec2(-texel.x, texel.y)).rgb;
    color = vec4(s / 16. * share, 1.);
  }`;
// What a wide lens does with a lamp: a thin line to both sides.
const STREAK = /* glsl */ `${HEAD} uniform float wide, least;
  void main() {
    vec3 s = vec3(0.); float w = 0.;
    for (int n = -8; n <= 8; n += 1) { float k = exp(-abs(float(n)) * .26); vec3 c = texture(map, v + vec2(float(n) * wide * texel.x, 0.)).rgb; s += max(c - least, 0.) * k; w += k; }
    color = vec4(s / w, 1.);
  }`;

const FILM = /* glsl */ `
  precision highp float; in vec2 v; out vec4 color;
  uniform sampler2D map, glow, streak, depth, soft; uniform vec2 size; uniform float aspect; uniform vec4 shock, shock2; uniform vec3 lift, tint; uniform vec4 focus;
  uniform float exposure, bloom, streaks, grain, time, split, edge, black, white, heat, colorful, warp, contrast;
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  // The curve of a film: the middle stays, bright light rolls off softly and loses its color late.
  float bend(float x) { x *= .92; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  vec3 curve(vec3 x) {
    vec3 each = vec3(bend(x.r), bend(x.g), bend(x.b)); float most = max(x.r, max(x.g, x.b)); if (most < 1e-4) return each;
    // A color of its own keeps its hue; only what is far brighter than white burns out.
    vec3 whole = x / most * bend(most); return mix(each, whole, .72 * (1. - smoothstep(.8, 4.5, most)));
  }
  vec2 wave(vec2 uv, vec4 s) {
    if (s.w == 0.) return vec2(0.);
    vec2 d = (uv - s.xy) * vec2(aspect, 1.); float r = length(d), k = (r - s.z) / .11;
    return -normalize(d + 1e-5) * s.w * exp(-k * k) * vec2(1. / aspect, 1.);
  }
  vec3 world(vec2 uv) {
    vec3 c = texture(map, uv).rgb;
    if (focus.w > 0.) {
      float z = texture(depth, uv).r, near = focus.x, far = focus.y;
      float at = near * far / (far - z * (far - near)), off = clamp((abs(at - focus.z) - focus.z * .07) * focus.w, 0., 1.);
      vec3 s = texture(soft, uv).rgb; c = mix(c, s, off * off * (3. - 2. * off));
    }
    return c;
  }
  void main() {
    vec2 uv = v, from = v - .5;
    uv += wave(v, shock) + wave(v, shock2);
    if (heat > 0.) uv += heat * vec2(sin(v.y * 90. + time * 9.), cos(v.x * 70. - time * 11.)) * .0012 * smoothstep(.7, .0, v.y);
    float far = dot(from, from) * 4.;
    vec2 apart = from * split * far + (wave(v, shock) + wave(v, shock2)) * .09;
    vec3 c = vec3(world(uv - apart).r, world(uv).g, world(uv + apart).b);
    vec3 g = texture(glow, uv).rgb;
    c = mix(c, g, bloom * .5) + g * bloom * .55;
    c += texture(streak, uv).rgb * streaks * vec3(.75, .9, 1.25);
    c *= exposure;
    c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, colorful) * tint + lift;
    c *= mix(1., smoothstep(1.9, .25, far), edge);
    c = curve(max(c, 0.) * (1. + white * 6.));
    c = mix(c, c * c * (3. - 2. * c), contrast);
    c = mix(c, vec3(1.), white * .35) * (1. - black);
    c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
    float n = hash(floor(v * size) + fract(time * 7.13) * 911.) - .5, dark = 1. - dot(c, vec3(.33));
    c += n * grain * (.35 + .65 * dark) + (hash(v * size + 3.7) - .5) / 255.;
    color = vec4(c, 1.);
  }`;

const target = (samples = 0, more = {}) =>
  new WebGLRenderTarget(4, 4, {
    type: HalfFloatType,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
    wrapS: ClampToEdgeWrapping,
    wrapT: ClampToEdgeWrapping,
    depthBuffer: false,
    generateMipmaps: false,
    samples,
    ...more,
  });
const material = (fragmentShader, uniforms, more = {}) =>
  new RawShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: VERTEX,
    fragmentShader,
    uniforms: Object.fromEntries(Object.entries(uniforms).map(([key, value]) => [key, { value }])),
    depthTest: false,
    depthWrite: false,
    blending: NoBlending,
    ...more,
  });

const LEVELS = 6;

export class Film {
  constructor(renderer, { samples = 4 } = {}) {
    this.renderer = renderer;
    this.main = target(samples, { depthBuffer: true });
    this.main.depthTexture = new DepthTexture(4, 4, UnsignedIntType);
    this.down = Array.from({ length: LEVELS }, () => target());
    this.up = Array.from({ length: LEVELS - 1 }, () => target());
    this.wide = [target(), target()];
    this.scene = new Scene();
    this.quad = new Mesh(new PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.downs = material(DOWN, { map: null, texel: new Vector2(), first: 0 });
    this.ups = material(UP, { map: null, texel: new Vector2(), share: 1 }, { blending: AdditiveBlending, transparent: true });
    this.copy = material(UP, { map: null, texel: new Vector2(), share: 1 });
    this.streaks = material(STREAK, { map: null, texel: new Vector2(), wide: 1, least: 1 });
    this.look = material(FILM, {
      map: null,
      glow: null,
      streak: null,
      depth: null,
      soft: null,
      size: new Vector2(),
      aspect: 1,
      shock: [0, 0, 0, 0],
      shock2: [0, 0, 0, 0],
      lift: new Vector3(),
      tint: new Vector3(1, 1, 1),
      focus: [0.1, 100, 10, 0],
      exposure: 1,
      bloom: 0.12,
      streaks: 0.1,
      grain: 0.04,
      time: 0,
      split: 0.004,
      edge: 0.55,
      black: 0,
      white: 0,
      heat: 0,
      colorful: 1.12,
      contrast: 0.35,
      warp: 0,
    });
    this.width = this.height = 0;
  }

  get set() {
    return this.look.uniforms;
  }

  // How many samples smooth an edge.
  smooth(samples) {
    if (samples === this.main.samples) return;
    this.main.samples = samples;
    this.main.dispose();
  }

  // The size in real pixels.
  size(width, height) {
    if (width === this.width && height === this.height) return;
    Object.assign(this, { width, height });
    this.main.setSize(width, height);
    let [w, h] = [width, height];
    for (let n = 0; n < LEVELS; n += 1) {
      [w, h] = [Math.max(2, Math.round(w / 2)), Math.max(2, Math.round(h / 2))];
      this.down[n].setSize(w, h);
      if (n < LEVELS - 1) this.up[n].setSize(w, h);
      if (n === 2) for (const one of this.wide) one.setSize(w, Math.max(2, Math.round(h / 1)));
    }
    this.set.size.value.set(width, height);
  }

  pass(what, into, clear = true) {
    this.quad.material = what;
    this.renderer.autoClear = clear;
    this.renderer.setRenderTarget(into);
    this.renderer.render(this.scene, this.camera);
    this.renderer.autoClear = true;
  }

  draw(scene, camera) {
    const { renderer, main, down, up, downs, ups, copy, streaks, wide, look, set } = this;
    renderer.setRenderTarget(main);
    renderer.render(scene, camera);
    const texel = (one, from) => one.uniforms.texel.value.set(1 / from.width, 1 / from.height);
    let from = main;
    down.forEach((into, n) => {
      downs.uniforms.map.value = from.texture;
      downs.uniforms.first.value = n === 0 ? 1 : 0;
      texel(downs, from);
      this.pass(downs, into);
      from = into;
    });
    // Each level lies over the next larger one: a small bright heart and a wide faint light around it.
    for (let n = LEVELS - 2; n >= 0; n -= 1) {
      copy.uniforms.map.value = down[n].texture;
      copy.uniforms.share.value = [0.42, 0.34, 0.3, 0.3, 0.34][n];
      texel(copy, down[n]);
      this.pass(copy, up[n]);
      const under = n === LEVELS - 2 ? down[n + 1] : up[n + 1];
      ups.uniforms.map.value = under.texture;
      ups.uniforms.share.value = [0.62, 0.72, 0.78, 0.8, 0.8][n];
      texel(ups, under);
      this.pass(ups, up[n], false);
    }
    if (set.streaks.value > 0) {
      const [one, two] = wide;
      Object.assign(streaks.uniforms.map, { value: down[2].texture });
      Object.assign(streaks.uniforms.wide, { value: 1.6 });
      Object.assign(streaks.uniforms.least, { value: 1.6 });
      texel(streaks, down[2]);
      this.pass(streaks, one);
      Object.assign(streaks.uniforms.map, { value: one.texture });
      Object.assign(streaks.uniforms.wide, { value: 7 });
      Object.assign(streaks.uniforms.least, { value: 0 });
      this.pass(streaks, two);
    }
    set.map.value = main.texture;
    set.depth.value = main.depthTexture;
    set.glow.value = up[0].texture;
    set.soft.value = up[1].texture;
    set.streak.value = wide[1].texture;
    set.focus.value[0] = camera.near;
    set.focus.value[1] = camera.far;
    this.pass(look, null);
  }

  // Its own shaders, one by one.
  async warm(breathe) {
    this.size(64, 36);
    await breathe();
    for (const one of [this.main, this.down[0], this.up[0]]) {
      this.renderer.setRenderTarget(one);
      this.renderer.clear();
      await breathe();
    }
    for (const one of [this.downs, this.ups, this.copy, this.streaks, this.look]) {
      this.quad.material = one;
      this.renderer.setRenderTarget(one === this.look ? null : this.down[0]);
      await this.renderer.compileAsync(this.scene, this.camera);
      await breathe();
    }
    this.renderer.setRenderTarget(null);
  }

  destroy() {
    for (const one of [this.main, ...this.down, ...this.up, ...this.wide]) one.dispose();
    for (const one of [this.downs, this.ups, this.copy, this.streaks, this.look]) one.dispose();
    this.quad.geometry.dispose();
  }
}

// A picture with smaller copies of itself: what lies on a floor that isn't quite smooth.
export const mirrorTarget = () => target(0, { depthBuffer: true, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
