/*
 * The hall: a black floor that mirrors, a wall of light, tubes, a truss with moving heads and their beams
 * in the haze, and a few thousand people. All of it is light on almost nothing: some hundred triangles
 * and formulas. In the measure of the hall, the board is a giant: a person is 0.95 high.
 */
import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  LinearFilter,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3,
  Vector4,
} from "three";
import { mirrorTarget } from "./film.js";

export const FLOOR = -1.78;
export const chanceOf = (seed) => {
  let value = seed;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const NOISE = /* glsl */ `
  float nHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(nHash(i), nHash(i + vec2(1., 0.)), f.x), mix(nHash(i + vec2(0., 1.)), nHash(i + vec2(1., 1.)), f.x), f.y); }
  float cloud(vec2 p) { return noise(p) * .5 + noise(p * 2.03 + 11.) * .27 + noise(p * 4.1 + 5.) * .15 + noise(p * 8.3) * .08; }`;

/* The floor ------------------------------------------------------------------------------------------------------ */
export class Floor {
  constructor() {
    this.mirror = mirrorTarget();
    this.camera = new PerspectiveCamera();
    this.uniforms = {
      map: { value: this.mirror.texture },
      matrix: { value: new Matrix4() },
      color: { value: new Color("#ffb52e") },
      second: { value: new Color("#3b5bff") },
      rings: { value: 0.5 },
      gloss: { value: 1 },
      time: { value: 0 },
      wave: { value: [0, 0, -9, 0] },
      on: { value: 1 },
    };
    const material = new ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: /* glsl */ `
        uniform mat4 matrix; varying vec4 vMirror; varying vec3 vAt;
        void main() { vec4 world = modelMatrix * vec4(position, 1.); vAt = world.xyz; vMirror = matrix * world; gl_Position = projectionMatrix * viewMatrix * world; }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D map; uniform vec3 color, second; uniform float rings, gloss, time, on; uniform vec4 wave; varying vec4 vMirror; varying vec3 vAt;
        ${NOISE}
        void main() {
          vec3 see = normalize(cameraPosition - vAt); float flat1 = clamp(see.y, 0., 1.);
          vec2 uv = vMirror.xy / vMirror.w, rough = vec2(noise(vAt.xz * 9.), noise(vAt.xz * 9. + 31.)) - .5;
          uv += rough * .006;
          float scuff = cloud(vAt.xz * 1.7), lod = 1.2 + scuff * 1.8;
          vec3 m = (textureLod(map, uv, lod).rgb * .5 + textureLod(map, uv + vec2(0., .012), lod + 1.).rgb * .3 + textureLod(map, uv - vec2(0., .02), lod + 2.).rgb * .2) * on;
          float fresnel = .11 + .89 * pow(1. - flat1, 4.);
          vec3 c = m * fresnel * gloss * (.75 + .5 * scuff);
          // Rings of light in the floor, as those of a board, around the middle of the stage.
          float r = length(vAt.xz - vec2(0., -1.)), w = fwidth(r);
          float lines = 0.;
          for (int n = 0; n < 3; n += 1) { float at = 5.2 + float(n) * 2.6; lines += (1. - smoothstep(.02, .02 + w * 1.5, abs(r - at))) * (1. - float(n) * .2); lines += exp(-abs(r - at) * 7.) * .06; }
          c += mix(color, second, smoothstep(5., 11., r)) * lines * rings * 1.4;
          float ring = exp(-pow((length(vAt.xz - wave.xy) - wave.z) * 1.6, 2.)) * wave.w; c += color * ring * 1.6;
          c += vec3(.0035, .004, .0055) * (.5 + scuff);
          float fade = smoothstep(26., 12., r); gl_FragColor = vec4(c * fade, 1.);
        }`,
    });
    this.mesh = new Mesh(new PlaneGeometry(60, 60).rotateX(-Math.PI / 2), material);
    this.mesh.position.y = FLOOR;
  }

  size(width, height) {
    this.mirror.setSize(Math.max(64, Math.round(width)), Math.max(64, Math.round(height)));
  }

  // What the floor sees: the hall from below, cut off at the floor (as three's Reflector does it).
  reflect(renderer, scene, camera, hidden) {
    const { mirror, uniforms } = this;
    if (!uniforms.on.value) return;
    const see = this.camera;
    const plane = new Plane(new Vector3(0, 1, 0), -FLOOR);
    see.position.setFromMatrixPosition(camera.matrixWorld);
    const look = new Vector3(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new Quaternion())).add(see.position);
    see.position.y = 2 * FLOOR - see.position.y;
    look.y = 2 * FLOOR - look.y;
    const up = new Vector3(0, 1, 0).applyQuaternion(camera.getWorldQuaternion(new Quaternion()));
    see.up.set(up.x, -up.y, up.z);
    see.lookAt(look);
    see.near = camera.near;
    see.far = camera.far;
    see.projectionMatrix.copy(camera.projectionMatrix);
    see.updateMatrixWorld();
    uniforms.matrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(see.projectionMatrix).multiply(see.matrixWorldInverse);
    plane.applyMatrix4(see.matrixWorldInverse);
    const clip = new Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const { elements: p } = see.projectionMatrix;
    const q = new Vector4((Math.sign(clip.x) + p[8]) / p[0], (Math.sign(clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    [p[2], p[6], p[10], p[14]] = [clip.x, clip.y, clip.z + 1, clip.w];
    this.mesh.visible = false;
    for (const one of hidden) one.visible = false;
    renderer.setRenderTarget(mirror);
    renderer.render(scene, see);
    renderer.setRenderTarget(null);
    this.mesh.visible = true;
    for (const one of hidden) one.visible = true;
  }
}

/* The wall of light behind the stage ---------------------------------------------------------------------------- */
export class Wall {
  constructor() {
    this.uniforms = {
      color: { value: new Color("#ffb52e") },
      second: { value: new Color("#5b2bff") },
      power: { value: 0.5 },
      time: { value: 0 },
      burst: { value: 0 },
      calm: { value: 1 },
      letters: { value: null },
      show: { value: 0 },
      glitch: { value: 0 },
      dots: { value: 1 },
    };
    const wide = 1.36;
    const geometry = new CylinderGeometry(15, 15, 8.4, 64, 1, true, Math.PI - wide / 2, wide);
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        side: DoubleSide,
        uniforms: this.uniforms,
        vertexShader: "varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: /* glsl */ `
          varying vec2 v; uniform vec3 color, second; uniform float power, time, burst, calm, show, glitch, dots; uniform sampler2D letters; ${NOISE}
          void main() {
            vec2 cells = vec2(300., 124.), p = vec2(1. - v.x, v.y);
            p.x += glitch * (step(.86, noise(vec2(floor(p.y * 26.), floor(time * 14.)))) * .06);
            vec2 q = (floor(p * cells) + .5) / cells, m = (q - .5) * vec2(2.42, 1.);
            // Slow curtains of light, and rays from the middle when something happens.
            float veil = pow(cloud(vec2(m.x * 2.2 + sin(m.y * 2. + time * .12) * .6, m.y * .7 - time * .05)), 2.2) * 2.2;
            float bars = pow(.5 + .5 * sin(m.x * 34. + time * .5 + sin(m.x * 5. - time * .3) * 3.), 8.) * smoothstep(-.5, .5, -m.y);
            float a = atan(m.y + .1, m.x), r = length(m + vec2(0., .1));
            float rays = pow(.5 + .5 * sin(a * 18. + time * .7), 5.) * smoothstep(0., .5, r), rings = pow(.5 + .5 * sin(r * 26. - time * 13.), 6.);
            vec3 c = mix(second, color, smoothstep(-.6, .7, m.y * .6 + sin(m.x * 2. + time * .2) * .5)) * (veil * .5 + bars * .22) * calm;
            c += mix(color, vec3(1.), .2) * (rays * .8 + rings * .5) * burst;
            float row = floor(q.y * 3.), run = (mod(row, 2.) * 2. - 1.) * time * .035; vec4 l = texture2D(letters, vec2(fract(q.x + run), q.y)); c = mix(c * (1. - .5 * min(show, 1.)), mix(color, vec3(1.), .25) * 1.7, l.a * show);
            vec2 f = fract(p * cells) - .5; float near = smoothstep(.9, .25, max(fwidth(p.x * cells.x), fwidth(p.y * cells.y))), dot1 = smoothstep(.5, .28, length(f)) * 1.7;
            c *= mix(1., dot1, near * dots) * smoothstep(.0, .08, p.y) * power;
            gl_FragColor = vec4(c + .002, 1.);
          }`,
      }),
    );
    this.mesh.position.set(0, FLOOR + 4.7, 4.2);
    const frame = new MeshStandardMaterial({ color: "#090a0d", metalness: 0.7, roughness: 0.5 });
    this.frame = new Mesh(new CylinderGeometry(15.15, 15.15, 8.9, 64, 1, true, Math.PI - wide / 2 - 0.02, wide + 0.04), frame);
    frame.side = DoubleSide;
    this.frame.position.copy(this.mesh.position);
    this.group = new Group().add(this.frame, this.mesh);
    this.canvas = Object.assign(document.createElement("canvas"), { width: 1200, height: 496 });
    this.texture = new CanvasTexture(this.canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.minFilter = LinearFilter;
    this.texture.generateMipmaps = false;
    this.uniforms.letters.value = this.texture;
  }
}

// Large words on the wall, in rows that run against each other.
export function wallWords(wall, text, color, { rows = 3, outline = true } = {}) {
  const { canvas, texture } = wall;
  const c = canvas.getContext("2d");
  c.clearRect(0, 0, canvas.width, canvas.height);
  const size = canvas.height / rows;
  c.font = `900 ${size * 1.12}px "Big Show", "Arial Black", sans-serif`;
  c.textBaseline = "alphabetic";
  const word = `${text.toLocaleUpperCase()}  `;
  const wide = c.measureText(word).width;
  for (let row = 0; row < rows; row += 1) {
    const y = size * (row + 0.89);
    for (let x = -wide * (row % 2 ? 0.5 : 0.15); x < canvas.width; x += wide) {
      const full = (Math.round(x / wide) + row) % 2 === 0;
      c.lineWidth = size * 0.022;
      c.strokeStyle = c.fillStyle = color;
      if (full || !outline) c.fillText(word, x, y);
      else c.strokeText(word, x, y);
    }
  }
  texture.needsUpdate = true;
}

/* Tubes of light, left and right in rows --------------------------------------------------------------------------- */
export class Tubes {
  constructor() {
    const at = new Object3D();
    const places = [];
    for (const side of [-1, 1])
      for (let n = 0; n < 9; n += 1) places.push([side * (6.6 + n * 1.05), -8.2 + n * 0.95 + (n % 2) * 0.35, 4.2 + (n % 3) * 0.9, side, n]);
    const geometry = new CylinderGeometry(0.045, 0.045, 1, 10, 1).translate(0, 0.5, 0);
    this.uniforms = {
      color: { value: new Color("#ffb52e") },
      second: { value: new Color("#5b2bff") },
      power: { value: 1 },
      time: { value: 0 },
      chase: { value: 0.3 },
      kick: { value: 0 },
    };
    this.mesh = new InstancedMesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader:
          "attribute float index; varying float vI; varying vec2 v; varying vec3 n; void main() { vI = index; v = uv; n = normalMatrix * mat3(instanceMatrix) * normal; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",
        fragmentShader: /* glsl */ `
          varying float vI; varying vec2 v; varying vec3 n; uniform vec3 color, second; uniform float power, time, chase, kick;
          void main() {
            float run = pow(.5 + .5 * sin(time * 1.7 - abs(vI - 8.5) * .55 + v.y * 2.2), 3.), lit = mix(.55, run * 1.6, chase) + kick * smoothstep(kick * 1.4, kick * 1.4 - .5, v.y);
            vec3 c = mix(color, second, clamp(abs(vI - 8.5) / 9. + (v.y - .5) * .4, 0., 1.));
            gl_FragColor = vec4(mix(c, vec3(1.), .25) * lit * power * 3.2 * smoothstep(0., .02, v.y) * smoothstep(1., .98, v.y), 1.);
          }`,
      }),
      places.length,
    );
    const index = new Float32Array(places.length);
    places.forEach(([x, z, high, side, n], i) => {
      at.position.set(x, FLOOR + 0.05, z);
      at.scale.set(1, high, 1);
      at.rotation.y = 0;
      at.updateMatrix();
      this.mesh.setMatrixAt(i, at.matrix);
      index[i] = side < 0 ? 8 - n : 9 + n;
    });
    geometry.setAttribute("index", new InstancedBufferAttribute(index, 1));
    this.mesh.frustumCulled = false;
  }
}

/* The truss, its moving heads, and the beams ------------------------------------------------------------------------ */
const tube = (list, from, to, thick) => list.push([new Vector3(...from), new Vector3(...to), thick]);
function rods(list, material) {
  const mesh = new InstancedMesh(new CylinderGeometry(1, 1, 1, 6, 1), material, list.length);
  const up = new Vector3(0, 1, 0);
  const matrix = new Matrix4();
  list.forEach(([a, b, thick], n) => {
    const way = b.clone().sub(a);
    const long = way.length();
    matrix.compose(a.clone().add(b).multiplyScalar(0.5), new Quaternion().setFromUnitVectors(up, way.normalize()), new Vector3(thick, long, thick));
    mesh.setMatrixAt(n, matrix);
  });
  mesh.frustumCulled = false;
  return mesh;
}

const beamMaterial = (uniforms) =>
  new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
    vertexShader: /* glsl */ `
            uniform float reach, wide; centroid varying vec3 vN, vS; centroid varying float along; centroid varying vec3 vP;
            void main() {
              along = -position.z; vec3 p = vec3(position.xy * (.1 / max(wide * reach, .01) * (1. - along) + along) * wide * reach, -along * reach);
              if (along < .001) p.xy = normalize(position.xy + 1e-6) * 0.;
              vec4 at = modelViewMatrix * vec4(p, 1.); vP = (modelMatrix * vec4(p, 1.)).xyz;
              vN = normalize(normalMatrix * vec3(normalize(position.xy + vec2(1e-5, 2e-5)), wide)); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at;
            }`,
    fragmentShader: /* glsl */ `
            uniform vec3 color; uniform float power, time, haze, seed, reach, soft1; centroid varying vec3 vN, vS, vP; centroid varying float along; ${NOISE}
            void main() {
              float at = clamp(along, 0., 1.), face = abs(dot(vN / max(length(vN), 1e-3), normalize(vS))), soft = pow(max(face, 1e-3), soft1) * smoothstep(0., .35, face);
              float smoke = .45 + .9 * cloud(vec2(vP.x * .55 + vP.z * .3 + seed, vP.y * .5 - time * .22) + time * .05);
              float a = soft * (1.7 / (1. + at * reach * .42)) * smoothstep(1., .55, at) * smoke * haze; if (!(a >= 0. && a < 60.)) a = 0.;
              gl_FragColor = vec4(clamp(mix(color, vec3(1.), .22 * exp(-at * 7.)) * a * power, vec3(0.), vec3(40.)), 1.);
            }`,
  });

export class Rig {
  constructor(heads = 14) {
    this.group = new Group();
    const list = [];
    const ring = (radius, y, z, parts, size) => {
      const point = (n, dy, dr) => {
        const a = (n / parts) * Math.PI * 2;
        return [(radius + dr) * Math.cos(a), y + dy, z + (radius + dr) * Math.sin(a)];
      };
      for (let n = 0; n < parts; n += 1) {
        for (const [dy, dr] of [
          [0, 0],
          [0, size],
          [size, size / 2],
        ])
          tube(list, point(n, dy, dr), point(n + 1, dy, dr), 0.028);
        tube(list, point(n, 0, 0), point(n + 0.5, size, size / 2), 0.014);
        tube(list, point(n + 0.5, size, size / 2), point(n + 1, 0, 0), 0.014);
        tube(list, point(n, 0, size), point(n + 0.5, size, size / 2), 0.014);
        tube(list, point(n + 0.5, size, size / 2), point(n + 1, 0, size), 0.014);
      }
    };
    ring(5.4, 5.1, -2.4, 36, 0.36);
    ring(9.6, 6.6, -1.5, 48, 0.42);
    this.metal = new MeshStandardMaterial({ color: "#70757f", metalness: 0.9, roughness: 0.42 });
    this.group.add(rods(list, this.metal));

    // The heads: a yoke, a drum, a lens that burns.
    this.heads = [];
    const black = new MeshStandardMaterial({ color: "#0b0c10", metalness: 0.5, roughness: 0.45 });
    const drum = new CylinderGeometry(0.15, 0.12, 0.4, 18).rotateX(-Math.PI / 2);
    const yoke = new BoxGeometry(0.42, 0.1, 0.12);
    const lens = new CylinderGeometry(0.13, 0.13, 0.02, 24).rotateX(-Math.PI / 2);
    const cone = new ConeGeometry(1, 1, 40, 1, true).translate(0, -0.5, 0).rotateX(Math.PI / 2);
    this.shared = { time: { value: 0 }, haze: { value: 1 } };
    for (let n = 0; n < heads; n += 1) {
      const low = n >= heads - 6;
      const upper = n < heads - 6;
      const place = new Vector3();
      if (upper) {
        const share = n / (heads - 7);
        const a = Math.PI * (1.06 + 0.88 * share);
        place.set(5.55 * Math.cos(a), 4.95, -2.4 + 5.55 * Math.sin(a) * 0.96);
      } else {
        const k = n - (heads - 6);
        place.set([-8.4, -6.9, -5.6, 5.6, 6.9, 8.4][k], FLOOR + 0.2, [-5.4, -6.7, -7.6, -7.6, -6.7, -5.4][k]);
      }
      const head = new Group();
      head.position.copy(place);
      const uniforms = {
        color: { value: new Color("#fff") },
        power: { value: 1 },
        reach: { value: 16 },
        wide: { value: 0.06 },
        seed: { value: n * 7.7 },
        soft1: { value: 2.4 },
        ...this.shared,
      };
      const beam = new Mesh(cone, beamMaterial(uniforms));
      beam.frustumCulled = false;
      beam.renderOrder = 5;
      const glass = new Mesh(
        lens,
        new ShaderMaterial({
          uniforms,
          vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
          fragmentShader: "uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .5) * power * 9., 1.); }",
        }),
      );
      glass.position.z = -0.21;
      const tilt = new Group().add(new Mesh(drum, black), glass, beam);
      head.add(new Mesh(yoke, black), tilt);
      this.group.add(head);
      this.heads.push({ head, tilt, beam, uniforms, low, place, share: upper ? n / (heads - 7) : (n - (heads - 6)) / 5 });
    }
    // The follow spot: one beam from above into the bed that counts.
    this.spot = {
      color: { value: new Color("#fff1d6") },
      power: { value: 0 },
      reach: { value: 9 },
      wide: { value: 0.055 },
      seed: { value: 3 },
      soft1: { value: 4.5 },
      ...this.shared,
    };
    this.follow = new Mesh(cone, beamMaterial(this.spot));
    this.follow.frustumCulled = false;
    this.follow.renderOrder = 6;
    this.group.add(this.follow);
    this.at = new Vector3();
  }

  // Turns a head to a point of the hall.
  aim(one, x, y, z) {
    one.tilt.lookAt(this.at.set(2 * one.place.x - x, 2 * one.place.y - y, 2 * one.place.z - z));
  }
}

/* The people ----------------------------------------------------------------------------------------------------- */
const POSES = 8;
const CELL = [128, 192];
function people() {
  const canvas = document.createElement("canvas");
  canvas.width = CELL[0] * POSES;
  canvas.height = CELL[1];
  const pen = canvas.getContext("2d");
  const chance = chanceOf(5);
  const signs = [];
  const limb = (points, width) => {
    pen.lineWidth = width;
    pen.lineCap = pen.lineJoin = "round";
    pen.beginPath();
    points.forEach(([x, y], n) => (n ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    pen.stroke();
  };
  for (let n = 0; n < POSES; n += 1) {
    pen.save();
    pen.translate(CELL[0] * (n + 0.5), 0);
    pen.fillStyle = pen.strokeStyle = "#fff";
    const wide = 25 + chance() * 6;
    pen.beginPath();
    pen.ellipse(0, 74, 13.5, 17, 0, 0, 7);
    pen.fill();
    if (n % 3 === 1) {
      pen.beginPath();
      pen.ellipse(0, 70, 18, 19, 0, Math.PI, 0);
      pen.fill();
      pen.fillRect(-17, 68, 6, 26);
      pen.fillRect(11, 68, 6, 26);
    }
    pen.fillRect(-6, 84, 12, 16);
    pen.beginPath();
    pen.moveTo(-wide, 192);
    pen.lineTo(-wide, 116);
    pen.quadraticCurveTo(-wide, 98, -8, 95);
    pen.lineTo(8, 95);
    pen.quadraticCurveTo(wide, 98, wide, 116);
    pen.lineTo(wide, 192);
    pen.fill();
    const arm = 11;
    if (n === 4)
      for (const k of [-1, 1])
        limb(
          [
            [k * (wide - 5), 108],
            [k * (wide + 12), 76],
            [k * (wide + 4), 34],
          ],
          arm,
        );
    if (n === 5) {
      limb(
        [
          [wide - 5, 108],
          [wide + 14, 72],
          [wide + 6, 30],
        ],
        arm,
      );
      pen.beginPath();
      pen.arc(wide + 6, 26, 8, 0, 7);
      pen.fill();
    }
    if (n === 6)
      for (const k of [-1, 1])
        limb(
          [
            [k * (wide - 5), 108],
            [k * (wide + 16), 70],
            [k * 9, 38],
          ],
          arm,
        );
    if (n === 7) {
      for (const k of [-1, 1])
        limb(
          [
            [k * (wide - 5), 108],
            [k * (wide + 8), 72],
            [k * 26, 40],
          ],
          arm,
        );
      pen.fillRect(-42, 6, 84, 38);
      signs.push(n);
    }
    pen.restore();
  }
  // Red is the body, green the light that falls on it from above and from the front, blue its edge.
  const mask = pen.getImageData(0, 0, canvas.width, canvas.height);
  const soft = document.createElement("canvas");
  Object.assign(soft, { width: canvas.width, height: canvas.height });
  const other = soft.getContext("2d");
  other.filter = "blur(3px)";
  other.drawImage(canvas, 0, 5);
  const blurred = other.getImageData(0, 0, canvas.width, canvas.height).data;
  // What stands on their signs.
  other.clearRect(0, 0, soft.width, soft.height);
  other.filter = "none";
  other.fillStyle = "#fff";
  for (const n of signs) other.fillRect(CELL[0] * (n + 0.5) - 40, 8, 80, 34);
  other.globalCompositeOperation = "destination-out";
  other.font = '900 41px "Big Show", "Arial Black", sans-serif';
  other.textAlign = "center";
  for (const n of signs) other.fillText("180", CELL[0] * (n + 0.5), 39);
  const words = other.getImageData(0, 0, canvas.width, canvas.height).data;
  const { data } = mask;
  for (let n = 0; n < data.length; n += 4) {
    const alpha = data[n + 3];
    data[n + 1] = Math.max(0, 255 - blurred[n + 3] * 1.05);
    data[n] = alpha;
    data[n + 2] = words[n + 3];
  }
  pen.putImageData(mask, 0, 0);
  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearFilter;
  texture.generateMipmaps = false;
  return texture;
}

export class Crowd {
  constructor(count = 2400) {
    const chance = chanceOf(11);
    const geometry = new InstancedBufferGeometry();
    const plane = new PlaneGeometry(0.72, 1.08).translate(0, 0.54, 0);
    geometry.index = plane.index;
    for (const key of ["position", "uv"]) geometry.setAttribute(key, plane.attributes[key]);
    const places = new Float32Array(count * 4);
    const kinds = new Float32Array(count * 4);
    let n = 0;
    // In front of the stage, in rows down in the hall; and on the stands around, one row above the other.
    const front = Math.round(count * 0.42);
    while (n < front) {
      const row = Math.floor(Math.pow(chance(), 0.8) * 22);
      const z = 7.4 + row * 0.62;
      const x = (chance() * 2 - 1) * (7 + row * 0.62);
      places.set([x, FLOOR - 1.05 + row * 0.03, z + chance() * 0.2, 0], n * 4);
      n += 1;
    }
    while (n < count) {
      const row = Math.floor(chance() * 13);
      const side = chance() < 0.5 ? -1 : 1;
      const a = 0.5 + chance() * 1.75;
      const radius = 14.5 + row * 0.72;
      places.set([side * radius * Math.sin(a), FLOOR - 0.6 + row * 0.44, 3 - radius * Math.cos(a) * 1.05, 1], n * 4);
      n += 1;
    }
    for (let k = 0; k < count; k += 1) kinds.set([chance(), chance(), chance(), chance()], k * 4);
    // Who is far away is drawn first.
    const order = Array.from({ length: count }, (_, k) => k).sort((p, q) => places[p * 4 + 2] - places[q * 4 + 2]);
    const sorted = new Float32Array(count * 4);
    order.forEach((from, k) => sorted.set(places.subarray(from * 4, from * 4 + 4), k * 4));
    geometry.setAttribute("place", new InstancedBufferAttribute(sorted, 4));
    geometry.setAttribute("kind", new InstancedBufferAttribute(kinds, 4));
    geometry.instanceCount = count;
    this.uniforms = {
      map: { value: people() },
      time: { value: 0 },
      wild: { value: 0 },
      phones: { value: 0.12 },
      color: { value: new Color("#ffb52e") },
      second: { value: new Color("#5b2bff") },
      power: { value: 0.6 },
      flash: { value: 0 },
      over: { value: 0 }, // 1 on a tall screen: it looks down on them, and the floor would cut them in half
      stage: { value: new Vector3(0, 0.6, -1) },
    };
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        vertexShader: /* glsl */ `
          attribute vec4 place, kind; uniform float time, wild, over; varying vec2 v; varying vec4 vKind; varying float vFar, vFace; varying vec2 vQ; uniform vec3 stage;
          void main() {
            vKind = kind; float up = step(1. - wild * 1.05, kind.y), pose = floor(kind.x * 4.) + up * 4.; if (pose > 6.5 && (kind.w < .7 || place.w < .5)) pose = 4. + floor(kind.w * 2.99);
            float beat = time * (1.7 + kind.z * .9) + kind.w * 6.28, jump = abs(sin(beat * 1.6)) * wild * (.12 + .26 * kind.z) + sin(beat * .35) * .012;
            v = vec2((pose + uv.x) / ${POSES}., uv.y); vQ = uv;
            float lean = sin(beat * .5) * (.03 + .1 * wild); float size = .88 + kind.w * .24;
            vec3 base = place.xyz + vec3(0., jump, 0.); vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = base + right * (position.x * size + lean * position.y) + vec3(0., position.y * size, 0.);
            vec4 at = viewMatrix * vec4(p, 1.); vFar = -at.z; vec3 to = normalize(stage - place.xyz), see = normalize(cameraPosition - place.xyz); vFace = dot(to, see) * .5 + .5;
            gl_Position = projectionMatrix * at; if (over > .5 && place.w < .5) gl_Position.z = -.98 * gl_Position.w;
          }`,
        fragmentShader: /* glsl */ `
          uniform sampler2D map; uniform vec3 color, second; uniform float power, phones, time, flash; varying vec2 v, vQ; varying vec4 vKind; varying float vFar, vFace;
          void main() {
            vec4 t = texture2D(map, v); float a = smoothstep(.35, .65, t.r);
            vec3 light = mix(color, second, vKind.z * .8), cloth = .35 + .9 * vec3(vKind.x, vKind.y, vKind.w);
            float rim = mix(pow(t.g, 3.) * .5, t.g * .3, vFace); vec3 c = mix(light, light * cloth, vFace) * (.004 + rim + vFace * vFace * .17) * power * (.25 + .75 * vQ.y * vQ.y); c += vec3(.9, .92, 1.) * t.b * vFace * vFace * .5 * power;
            // Who looks at us from the other side of the stage holds a light now and then.
            float glow = step(1. - phones, vKind.w) * step(.2, vFace), spot = length((vQ - vec2(.62, .45)) * vec2(.72, 1.08) / .72);
            float blink = .75 + .25 * sin(time * (1. + vKind.x) + vKind.y * 40.); float shot = step(.985, fract(sin(floor(time * 9. + vKind.x * 40.) * 91.7 + vKind.y * 517.) * 437.5)) * flash;
            float light1 = (smoothstep(.055, .03, spot)) * (glow * blink * 3.5 + shot * 26.); c += vec3(.86, .93, 1.) * light1; a = max(a, step(.01, light1));
            // Below the belt they melt into the dark of the hall, and nobody stands in front of the lens.
            a *= smoothstep(.02, .42, vQ.y) * smoothstep(1.6, 5.2, vFar);
            if (a < .02) discard; gl_FragColor = vec4(c, a);
          }`,
      }),
    );
    this.mesh.frustumCulled = false;
  }

  // So many of them, from every row, and still the far ones first.
  fewer(count) {
    const { geometry } = this.mesh;
    const all = geometry.instanceCount;
    if (count >= all) return;
    for (const { array } of [geometry.attributes.place, geometry.attributes.kind])
      for (let k = 0; k < count; k += 1) array.copyWithin(k * 4, Math.floor((k * all) / count) * 4, Math.floor((k * all) / count) * 4 + 4);
    geometry.attributes.place.needsUpdate = geometry.attributes.kind.needsUpdate = true;
    geometry.instanceCount = count;
  }
}

/* Haze that hangs in the hall ---------------------------------------------------------------------------------------- */
export class Haze {
  constructor() {
    this.uniforms = { color: { value: new Color("#ffb52e") }, second: { value: new Color("#5b2bff") }, power: { value: 0.4 }, time: { value: 0 } };
    const geometry = new BufferGeometry();
    const [position, uv, index, depth] = [[], [], [], []];
    [
      [-9, 34, 12, 1.6],
      [-5.5, 30, 6, -0.4],
      [-3.4, 26, 3.4, -1.1],
    ].forEach(([z, w, h, y], n) => {
      position.push(-w / 2, y - h / 2, z, w / 2, y - h / 2, z, w / 2, y + h / 2, z, -w / 2, y + h / 2, z);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      depth.push(n, n, n, n);
      index.push(n * 4, n * 4 + 1, n * 4 + 2, n * 4, n * 4 + 2, n * 4 + 3);
    });
    geometry.setAttribute("position", new Float32BufferAttribute(position, 3));
    geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
    geometry.setAttribute("depth", new Float32BufferAttribute(depth, 1));
    geometry.setIndex(index);
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader:
          "attribute float depth; varying vec2 v; varying float vD; void main() { v = uv; vD = depth; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: /* glsl */ `
          varying vec2 v; varying float vD; uniform vec3 color, second; uniform float power, time; ${NOISE}
          void main() {
            float s = cloud(vec2(v.x * (6. - vD) + time * (.03 + .02 * vD) + vD * 9., v.y * 2.6 - time * .02)), edge = smoothstep(0., .22, v.x) * smoothstep(1., .78, v.x) * smoothstep(0., .4, v.y) * smoothstep(1., .45, v.y);
            gl_FragColor = vec4(mix(second, color, clamp(v.y * .9 + (s - .5), 0., 1.)) * s * s * edge * power * .16, 1.);
          }`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
  }
}
