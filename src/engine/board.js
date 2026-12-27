/*
 * The board and the darts. The face of the board is a formula and not a picture, so it is sharp from the
 * last row and with the camera a finger's width before a treble: fibres, wires that shine, and a
 * light of its own for each of the 82 beds. One unit is the outer edge of the double ring, 170 mm.
 */
import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DataTexture,
  DoubleSide,
  FloatType,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NearestFilter,
  Object3D,
  PlaneGeometry,
  RGBAFormat,
  RingGeometry,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  TorusGeometry,
  Vector2,
} from "three";
import { ORDER, RINGS } from "../places.js";

const TURN = Math.PI / 10;
export const BARS = 120;

const FACE_HEAD = /* glsl */ `
  varying vec2 vFace; uniform sampler2D uBeds; uniform float uDark, uTime;
  float fHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fHash(i), fHash(i + vec2(1., 0.)), f.x), mix(fHash(i + vec2(0., 1.)), fHash(i + vec2(1., 1.)), f.x), f.y); }
  const float WIRE = .0046;
  // How far the nearest wire is, and in which direction it lies.
  vec3 wire(vec2 p) {
    float r = length(p); vec2 out1 = p / max(r, 1e-4); float d = 9.; vec2 way = out1;
    float list[6]; list[0] = ${RINGS.bull}; list[1] = ${RINGS.outer}; list[2] = ${RINGS.treble[0]}; list[3] = ${RINGS.treble[1]}; list[4] = ${RINGS.double[0]}; list[5] = 1.;
    for (int n = 0; n < 6; n += 1) { float e = r - list[n]; if (abs(e) < abs(d)) { d = e; way = out1; } }
    if (r > ${RINGS.outer} && r < 1.02) { float a = atan(p.x, p.y) / ${TURN} , e = fract(a) - .5; float side = sin(e * ${TURN}) * r; if (abs(side) < abs(d)) { d = side; way = vec2(out1.y, -out1.x); } }
    return vec3(d, way);
  }`;
const FACE_COLOR = /* glsl */ `
  float fR = length(vFace), fA = atan(vFace.x, vFace.y) / ${TURN};
  int fBed = int(mod(floor(fA + .5) + 20., 20.)); bool fOdd = (fBed & 1) == 1;
  float fPix = max(fwidth(vFace.x), fwidth(vFace.y));
  vec3 fFace = fOdd ? vec3(.78, .66, .46) : vec3(.0065, .0065, .0075); int fRing = 0; float fPart = 0.;
  if (fR > ${RINGS.double[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 3; }
  else if (fR > ${RINGS.treble[1]}) fRing = 2;
  else if (fR > ${RINGS.treble[0]}) { fFace = fOdd ? vec3(.0, .235, .085) : vec3(.56, .012, .03); fRing = 1; }
  if (fR < ${RINGS.outer}) { fFace = vec3(.0, .235, .085); fRing = 4; fBed = 0; }
  if (fR < ${RINGS.bull}) { fFace = vec3(.56, .012, .03); fRing = 4; fBed = 1; }
  bool fOut = fR > 1.; if (fOut) { fFace = vec3(.0035, .0037, .0045); }
  // Sisal: the ends of the fibres, light and dark, close together.
  float fNear = 1. - smoothstep(.0012, .006, fPix), fFar = 1. - smoothstep(.006, .03, fPix);
  float fine = fNoise(vFace * 520.) * .6 + fNoise(vFace * 260. + 7.) * .4, broad = fNoise(vFace * 46.) * .5 + fNoise(vFace * 15. + 3.) * .5;
  if (!fOut) fFace *= mix(1., .55 + fine * .9, fNear) * (.84 + broad * .32);
  vec3 fWire = wire(vFace); float fIs = (1. - smoothstep(WIRE - fPix, WIRE + fPix, abs(fWire.x))) * min(1., WIRE * 2.6 / fPix);
  float fShade = 1. - smoothstep(.001, .013, abs(wire(vFace + vec2(-.003, .0085)).x)); fFace *= 1. - .55 * fShade * (fOut ? 0. : 1.);
  vec4 fHot = texelFetch(uBeds, ivec2(fBed, fRing), 0);
  if (fOut) fHot = vec4(0.);
  float fEdge = exp(-max(abs(fWire.x) - WIRE, 0.) * 26.), fLit = .5 + 1.5 * fEdge;
  fFace *= mix(uDark, 1., fHot.a);
  diffuseColor.rgb = mix(fFace, vec3(.72, .74, .78) * mix(max(uDark, .3), 1., .5), fIs);`;

export class Board {
  constructor(letters) {
    const group = (this.group = new Group());
    this.beds = new DataTexture(new Float32Array(20 * 5 * 4), 20, 5, RGBAFormat, FloatType);
    this.beds.minFilter = this.beds.magFilter = NearestFilter;
    const shared = (this.shared = { uBeds: { value: this.beds }, uDark: { value: 1 }, uTime: { value: 0 } });
    const face = new MeshStandardMaterial({ roughness: 0.86, metalness: 0 });
    face.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, shared);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vFace;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvFace = position.xy;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${FACE_HEAD}`)
        .replace("#include <map_fragment>", FACE_COLOR)
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor = mix(fOut ? .5 : .9, .24, fIs);")
        .replace("#include <metalnessmap_fragment>", "float metalnessFactor = fIs;")
        .replace(
          "#include <normal_fragment_maps>",
          `vec2 fTilt = fWire.yz * clamp(fWire.x / WIRE, -1., 1.) * fIs * .8 + (vec2(fNoise(vFace * 300.), fNoise(vFace * 300. + 40.)) - .5) * .8 * fNear * (1. - fIs) * (fOut ? .25 : 1.);
           normal = normalize(normal + (viewMatrix * modelMatrixOut * vec4(fTilt, 0., 0.)).xyz);`,
        )
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += fHot.rgb * fLit * (1. - fIs * .7) * (.75 + .25 * fine);");
      shader.fragmentShader = shader.fragmentShader.replace("varying vec2 vFace;", "varying vec2 vFace; uniform mat4 modelMatrixOut;");
      shader.uniforms.modelMatrixOut = { value: front.matrixWorld };
    };
    const disc = new CylinderGeometry(RINGS.edge, RINGS.edge, 0.001, 128, 1).rotateX(Math.PI / 2);
    const front = new Mesh(disc, face);
    front.receiveShadow = true;
    group.add(front);

    const rubber = new MeshStandardMaterial({ color: "#0a0b0e", roughness: 0.55, metalness: 0.1 });
    const body = new Mesh(
      new LatheGeometry(
        [
          [1.3, 0.001],
          [1.335, 0.004],
          [1.35, -0.02],
          [1.35, -0.2],
          [1.3, -0.23],
        ].map(([x, y]) => new Vector2(x, y)),
        128,
      ).rotateX(Math.PI / 2),
      rubber,
    );
    body.receiveShadow = true;
    group.add(body);

    // The numbers stand on their ring as cut metal.
    const metal = new MeshStandardMaterial({ color: "#eef1f6", metalness: 0.55, roughness: 0.3, emissive: "#ffffff", emissiveIntensity: 0.16 });
    this.metal = metal;
    ORDER.forEach((number, n) => {
      const text = String(number);
      const { signs, width } = letters.line(text, 0.02);
      const one = new Group();
      for (const { sign, x } of signs) {
        const mesh = new Mesh(letters.body(sign, { deep: 0.1, edge: 0.018, steps: 2 }), metal);
        mesh.position.set(x - width / 2, -0.5, 0);
        mesh.castShadow = true;
        one.add(mesh);
      }
      const angle = n * TURN;
      const below = Math.cos(angle) < -0.2;
      one.scale.setScalar(0.155);
      one.position.set(1.165 * Math.sin(angle), 1.165 * Math.cos(angle), 0.018);
      one.rotation.z = below ? Math.PI - angle : -angle;
      group.add(one);
    });

    // Behind it a plate, a ring of light, and a crown of bars that answers every hit.
    const plate = new Mesh(
      new LatheGeometry(
        [
          [0, -0.34],
          [1.7, -0.34],
          [1.74, -0.31],
          [1.74, -0.26],
          [1.7, -0.235],
          [1.42, -0.235],
          [1.34, -0.2],
        ]
          .reverse()
          .map(([x, y]) => new Vector2(x, y)),
        96,
      ).rotateX(Math.PI / 2),
      new MeshStandardMaterial({ color: "#15171d", metalness: 0.85, roughness: 0.38, side: DoubleSide }),
    );
    group.add(plate);
    this.light = new ShaderMaterial({
      uniforms: { color: { value: new Color("#ffb52e") }, power: { value: 5 } },
      vertexShader: "varying vec3 n; void main() { n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader:
        "varying vec3 n; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .35) * power * (.35 + .65 * max(normalize(n).z, 0.)), 1.); }",
    });
    const ring = new Mesh(new TorusGeometry(1.415, 0.017, 10, 160), this.light);
    ring.position.z = -0.17;
    group.add(ring);

    this.crown = new ShaderMaterial({
      uniforms: { color: { value: new Color("#ffb52e") }, power: { value: 1 }, time: { value: 0 }, hit: { value: [0, 9, 0, 0] }, fill: { value: 0.25 } },
      vertexShader: /* glsl */ `
        attribute float index; varying float lit; varying float along; uniform float time, fill; uniform vec4 hit;
        void main() {
          float a = index / ${BARS}. * 6.2831853; along = position.y;
          float idle = .5 + .5 * sin(a * 3. + time * 1.3) * sin(a * 5. - time * .8);
          float d = abs(mod(a - hit.x + 3.14159265, 6.2831853) - 3.14159265), wave = exp(-pow((d - hit.y * 5.) * 2.2, 2.)) * exp(-hit.y * 1.4) * hit.z;
          lit = clamp(fill * (.35 + .65 * idle) + wave * 1.3 + hit.w, 0., 1.4);
          vec3 p = position; p.y = 1.475 + position.y * (.035 + .2 * lit);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.);
        }`,
      fragmentShader:
        "varying float lit, along; uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), clamp(lit - .7, 0., .6)) * power * (.1 + lit * 3.4) , 1.); }",
    });
    const bar = new BoxGeometry(0.02, 1, 0.012).translate(0, 0.5, 0);
    const crown = new InstancedMesh(bar, this.crown, BARS);
    const at = new Object3D();
    const index = new Float32Array(BARS);
    for (let n = 0; n < BARS; n += 1) {
      index[n] = n;
      at.rotation.z = (-n / BARS) * Math.PI * 2;
      at.position.z = -0.225;
      at.updateMatrix();
      crown.setMatrixAt(n, at.matrix);
    }
    bar.setAttribute("index", new InstancedBufferAttribute(index, 1));
    crown.frustumCulled = false;
    group.add(crown);
    this.front = front;
    // All of it, with the light of its crown: what stays in the picture, see frame.js.
    this.whole = { of: group, round: 1.62 };
    // Rings of light that close in on the bed that wins.
    this.mark = new Mesh(
      new PlaneGeometry(1.5, 1.5),
      new ShaderMaterial({
        uniforms: { color: { value: new Color("#ffb52e") }, power: { value: 1 }, time: { value: 0 } },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader: "varying vec2 v; void main() { v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: /* glsl */ `
          varying vec2 v; uniform vec3 color; uniform float power, time;
          void main() {
            float r = length(v), w = fwidth(r), a = atan(v.y, v.x), c = 0.;
            float t = fract(time / 1.1), near = mix(.62, .15, 1. - pow(1. - t, 3.));
            c += (1. - smoothstep(.006, .006 + w * 1.5, abs(r - near))) * smoothstep(0., .25, t) * (1. - smoothstep(.75, 1., t)) * 2.;
            float cuts = step(.12, abs(fract(a / 1.5707963 + time * .06) - .5)); c += (1. - smoothstep(.009, .009 + w * 1.5, abs(r - .15))) * cuts * 3.;
            c += exp(-r * 9.) * .5 * (.6 + .4 * sin(time * 5.7));
            gl_FragColor = vec4(mix(color, vec3(1.), .4) * c * power, 1.);
          }`,
      }),
    );
    this.mark.visible = false;
    this.mark.renderOrder = 3;
    group.add(this.mark);
    // Around the one dart that counts in the bull-off.
    const around = (from, to, z, look) => {
      const one = new Mesh(new RingGeometry(from, to, 64), new MeshBasicMaterial({ transparent: true, depthWrite: false, ...look }));
      one.position.z = z;
      return one;
    };
    // Its own color on a dark edge, so that it is there on the light fields and on the dark ones.
    const color = around(0.112, 0.142, 0.002, {});
    this.first = new Group();
    this.first.color = color.material.color;
    this.first.add(around(0.098, 0.156, 0.001, { color: "#000000" }), color);
    color.renderOrder = 1;
    this.first.position.z = 0.012;
    this.first.visible = false;
    group.add(this.first);
  }

  // Lights beds: { T20: [r, g, b, own] }, the color above white, and 1 for a bed that stays bright in the dark.
  glow(beds) {
    const { data } = this.beds.image;
    data.fill(0);
    for (const [bed, value] of Object.entries(beds)) {
      const at =
        bed === "BULL" ? 20 * 4 + 1 : bed === "25" ? 20 * 4 : bed === "MISS" ? -1 : ORDER.indexOf(Number(bed.slice(1))) + 20 * { S: 2, D: 3, T: 1 }[bed[0]];
      if (at < 0) continue;
      data.set(value, at * 4);
      if (bed[0] === "S") data.set(value, (at - 40) * 4);
    }
    this.beds.needsUpdate = true;
  }
}

/* The darts: the tip is the origin, the flight points to +z. ----------------------------------------------------- */
const turned = (points, around = 28) =>
  new LatheGeometry(
    points.map(([r, z]) => new Vector2(r, z)),
    around,
  ).rotateX(Math.PI / 2);
let parts = null;
function shapes() {
  if (parts) return parts;
  const wing = new Shape();
  wing.moveTo(0.004, 0.63);
  wing.bezierCurveTo(0.03, 0.63, 0.05, 0.645, 0.085, 0.69);
  wing.bezierCurveTo(0.125, 0.74, 0.137, 0.78, 0.135, 0.83);
  wing.bezierCurveTo(0.133, 0.88, 0.12, 0.905, 0.095, 0.905);
  wing.bezierCurveTo(0.06, 0.905, 0.03, 0.885, 0.004, 0.865);
  const flight = new ShapeGeometry(wing, 10).rotateX(Math.PI / 2);
  parts = {
    point: turned([
      [0, 0],
      [0.0045, 0.02],
      [0.0068, 0.05],
      [0.0068, 0.2],
    ]),
    barrel: turned([
      [0.0068, 0.19],
      [0.0125, 0.196],
      [0.0185, 0.22],
      [0.0205, 0.25],
      [0.0215, 0.33],
      [0.0205, 0.41],
      [0.0165, 0.455],
      [0.0125, 0.468],
      [0.0085, 0.47],
    ]),
    shaft: turned([
      [0.0085, 0.468],
      [0.0115, 0.476],
      [0.0095, 0.5],
      [0.0085, 0.64],
      [0.011, 0.65],
      [0.0085, 0.7],
      [0.004, 0.86],
      [0, 0.87],
    ]),
    flight,
    steel: new MeshStandardMaterial({ color: "#dfe4ea", metalness: 1, roughness: 0.18 }),
    tungsten: new MeshStandardMaterial({ color: "#9aa0ab", metalness: 1, roughness: 0.3 }),
  };
  // The grip: fine rings, cut into the barrel.
  parts.tungsten.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vAlong;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvAlong = position.z;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vAlong;")
      .replace(
        "#include <color_fragment>",
        "float cut = smoothstep(.235, .25, vAlong) * (1. - smoothstep(.41, .425, vAlong)), ring = .5 + .5 * cos(vAlong * 640.); diffuseColor.rgb *= 1. - .62 * cut * ring;",
      )
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = roughness + .2 * cut;");
  };
  return parts;
}

export class Dart {
  constructor(color) {
    const { point, barrel, shaft, flight, steel, tungsten } = shapes();
    const group = (this.group = new Group());
    const body = (this.body = new Group());
    group.add(body);
    this.color = new Color(color);
    this.paint = new MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.1, emissive: color, emissiveIntensity: 0.2, side: DoubleSide });
    // A flight in the color of the player, with a white edge and a stripe.
    this.paint.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWing;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvWing = position;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vWing;")
        .replace(
          "#include <color_fragment>",
          "float far = vWing.x, at = vWing.z - far * .55; float stripe = smoothstep(.748, .752, at) * (1. - smoothstep(.772, .776, at)); diffuseColor.rgb = mix(diffuseColor.rgb * (.55 + 3.2 * far), vec3(.9), stripe * .85);",
        );
    };
    const plastic = new MeshStandardMaterial({ color: "#101116", roughness: 0.4 });
    body.add(new Mesh(point, steel), new Mesh(barrel, tungsten), new Mesh(shaft, plastic));
    for (let n = 0; n < 4; n += 1) {
      const one = new Mesh(flight, this.paint);
      one.rotation.z = (n * Math.PI) / 2 + Math.PI / 4;
      body.add(one);
    }
    for (const one of body.children) {
      one.castShadow = true;
      one.receiveShadow = true;
    }
    this.trail = new Mesh(
      new PlaneGeometry(1, 1).translate(0, 0.5, 0),
      new ShaderMaterial({
        uniforms: { color: { value: this.color }, power: { value: 0 } },
        vertexShader: "varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader:
          "varying vec2 v; uniform vec3 color; uniform float power; void main() { float a = pow(clamp(1. - v.y, 0., 1.), 2.2) * pow(clamp(1. - abs(v.x * 2. - 1.), 0., 1.), 1.6); gl_FragColor = vec4(mix(color, vec3(1.), .35 * a) * a * power, 1.); }",
        blending: AdditiveBlending,
        depthWrite: false,
        transparent: true,
        side: DoubleSide,
      }),
    );
    this.trail.rotation.x = Math.PI / 2;
    this.trail.position.z = 0.7;
    this.trail.scale.set(0.2, 3.2, 1);
    const across = this.trail.clone();
    across.rotation.set(Math.PI / 2, Math.PI / 2, 0);
    this.trails = [this.trail, across];
    body.add(...this.trails);
  }

  tint(color) {
    this.color.set(color);
    this.paint.color.set(color);
    this.paint.emissive.set(color);
  }

  // On its way: `part` from the hand (0) to the board (1), `after` the seconds that it has been in it.
  fly({ x, y, z = 0, part = 1, after = 9, from = [x * 0.25 + 0.4, y * 0.25 - 1.1, 9], lean = 0.15, side = 0, deep = 0.055 }) {
    const p = Math.min(1, part);
    const arc = Math.sin(p * Math.PI) * 0.05 * (from[2] - z);
    this.group.position.set(from[0] + (x - from[0]) * p, from[1] + (y - from[1]) * p + arc, from[2] + (z - deep - from[2]) * p);
    const swing = p < 1 ? 0 : Math.exp(-after * 6.5) * Math.sin(after * 62) * 0.13;
    const rise = -Math.atan2(y - from[1] + Math.cos(p * Math.PI) * 0.05 * Math.PI * (from[2] - z), from[2] - z);
    const settled = p < 1 ? 0 : Math.min(1, after * 9);
    this.group.rotation.set(rise * (1 - settled) - lean * settled + swing, side * settled + Math.atan2(from[0] - x, from[2] - z) * (1 - settled), 0, "YXZ");
    this.body.rotation.z = p * 7;
    const trail = p < 1 ? 1.6 * Math.min(1, p * 3) : Math.max(0, 1.6 - after * 9);
    for (const one of this.trails) {
      one.visible = trail > 0;
      one.material.uniforms.power.value = trail;
    }
  }
}
