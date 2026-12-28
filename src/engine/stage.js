/*
 * The stage: one renderer and one hall for everything that Big Show shows in 3D, the game and its big moments.
 * Whoever draws takes the desk (`light`), the camera (`view`) and the things, and calls draw().
 */
import {
  BoxGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DirectionalLight,
  EquirectangularReflectionMapping,
  FloatType,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  SpotLight,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { Crowd, Floor, FLOOR, Haze, Rig, Tubes, Wall } from "./arena.js";
import { Board, Dart } from "./board.js";
import { Film } from "./film.js";
import { PIXEL } from "./effects.js";
import { swingOf } from "./frame.js";
import { Letters } from "./letters.js";

export { FLOOR };

// What metal sees: a dark hall with lamps in it. Metal looks like metal only by what it mirrors.
function* surroundings(renderer) {
  const [w, h] = [128, 64];
  const data = new Float32Array(w * h * 4);
  const soft = (x, a, b, s) => {
    const k = (v) => 1 / (1 + Math.exp(-v / s));
    return k(x - a) * k(b - x);
  };
  const lamps = [
    // from and to: around in turns (0 is behind the camera), up from -1 to 1, and the color
    [0.02, 0.1, 0.25, 0.75, 9, 8.6, 8.2],
    [0.88, 0.97, 0.3, 0.7, 9, 8.6, 8.2],
    [0.16, 0.19, -0.5, 0.9, 7, 7.6, 9.5],
    [0.8, 0.83, -0.5, 0.9, 9.5, 7.8, 5.4],
    [0.27, 0.33, 0.1, 0.5, 2.6, 3, 4.6],
    [0.66, 0.72, 0.05, 0.45, 4.6, 3.2, 2],
    [0.42, 0.45, -0.2, 0.8, 3, 3, 3.4],
    [0.55, 0.58, -0.2, 0.8, 3, 3, 3.4],
  ];
  for (let y = 0; y < h; y += 1)
    for (let x = 0; x < w; x += 1) {
      const [u, v] = [(x + 0.5) / w, 1 - ((y + 0.5) / h) * 2];
      // Above, a wide soft light that ends in the dark of the horizon; below, the warm glow of the stage.
      const sky = v > 0 ? 0.012 + 2.1 * soft(v, 0.42, 0.86, 0.035) + 0.22 * Math.pow(v, 0.8) : 0.012 + 0.34 * Math.exp(-Math.abs(v + 0.3) * 5);
      const c = v > 0 ? [sky, sky * 1.02, sky * 1.1] : [sky * 1.15, sky * 0.82, sky * 0.5];
      for (const [a, b, low, high, ...color] of lamps) {
        const k = soft(u, a, b, 0.004) * soft(v, low, high, 0.02);
        color.forEach((value, n) => (c[n] += value * k));
      }
      data.set([...c, 1], ((h - 1 - y) * w + x) * 4);
    }
  const texture = new DataTexture(data, w, h, RGBAFormat, FloatType);
  texture.mapping = EquirectangularReflectionMapping;
  texture.magFilter = texture.minFilter = LinearFilter;
  texture.colorSpace = LinearSRGBColorSpace;
  texture.needsUpdate = true;
  yield;
  const maker = new PMREMGenerator(renderer);
  maker.compileEquirectangularShader();
  yield;
  const made = maker.fromEquirectangular(texture);
  texture.dispose();
  maker.dispose();
  return made;
}

// How much a picture may be stretched, each way.
const NEAR = 1.25;

export class Stage {
  constructor(canvas, font, { quality = 3 } = {}) {
    Object.assign(this, { canvas, font });
    this.quality = quality;
    this.width = this.height = 0;
  }

  // What it is made of, in steps that a page can take between two pictures.
  *steps() {
    const { canvas, quality, font } = this;
    const context = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance" });
    if (!context) throw new Error("this browser has no WebGL 2");
    yield;
    const renderer = (this.renderer = new WebGLRenderer({ canvas, context, antialias: false, alpha: false, stencil: false, depth: false }));
    renderer.outputColorSpace = LinearSRGBColorSpace;
    renderer.shadowMap.enabled = quality > 0;
    renderer.shadowMap.type = PCFShadowMap;
    renderer.setClearColor("#000", 1);
    yield;
    this.film = new Film(renderer, { samples: quality > 1 ? 4 : 0 });
    this.letters = new Letters(font);
    const scene = (this.scene = new Scene());
    yield;
    this.world = yield* surroundings(renderer);
    yield;
    scene.environment = this.world.texture;
    scene.environmentIntensity = 0.5;
    this.camera = new PerspectiveCamera(24, 1, 0.2, 80);

    this.key = new SpotLight("#fff3dd", 40, 0, 0.36, 0.55, 0);
    this.key.position.set(1.6, 6.6, 7.4);
    this.key.castShadow = quality > 0;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.bias = -0.0004;
    this.key.shadow.radius = 2.4;
    this.key.shadow.camera.near = 2;
    this.key.shadow.camera.far = 20;
    this.left = new DirectionalLight("#ffffff", 0.6);
    this.left.position.set(-6, 3, -2);
    this.right = new DirectionalLight("#ffffff", 0.6);
    this.right.position.set(6, 2.4, -2.4);
    scene.add(this.key, this.key.target, this.left, this.right);

    yield;
    this.floor = new Floor();
    this.wall = new Wall();
    this.tubes = new Tubes();
    this.rig = new Rig();
    yield;
    this.crowd = new Crowd(quality > 2 ? 3000 : quality > 1 ? 1600 : 800);
    this.haze = new Haze();
    yield;
    this.board = new Board(this.letters);
    yield;
    scene.add(this.floor.mesh, this.wall.group, this.tubes.mesh, this.rig.group, this.crowd.mesh, this.haze.mesh, this.board.group);
    this.darts = [0, 1, 2].map(() => {
      const dart = new Dart("#ffb52e");
      dart.group.visible = false;
      this.board.group.add(dart.group);
      return dart;
    });
    this.panel = new Panel(quality);
    scene.add(this.panel.group);
    this.props = new Group();
    // What is right before the lens and moves with it, such as glass: 1 is as far away as its own size in the measure of the picture.
    this.near = new Group();
    this.camera.add(this.near);
    scene.add(this.props, this.camera);
    yield;
    this.view = { from: new Vector3(0, 0, 9), to: new Vector3(0, 0, 0), roll: 0, fov: 24, shake: 0 };
  }

  // The room of the picture, and how many pixels the screen has for each of the page. A moment is `lent` the picture of the scene
  // where that has nearly its size, as on a tablet on the wall, and the page stretches it by the little that is missing, which nobody
  // sees. All the buffers behind a picture made anew take such a device a tenth of a second, right as the moment begins, and once
  // more at its end.
  size(width, height, ratio, lent = false) {
    this.camera.aspect = this.film.set.aspect.value = width / height;
    this.camera.updateProjectionMatrix();
    const [w, h] = [Math.max(2, Math.round(width * ratio)), Math.max(2, Math.round(height * ratio))];
    const near = (one, other) => one <= other * NEAR && other <= one * NEAR;
    if (lent ? near(w, this.width) && near(h, this.height) : w === this.width && h === this.height) return;
    Object.assign(this, { width: w, height: h });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.film.size(w, h);
    this.floor.size(w / 2, h / 2);
  }

  // Every shader is made before its picture is needed, one after the other, so that the page goes on between them.
  async warm(breathe) {
    const { renderer, scene, camera } = this;
    const list = [];
    scene.traverse((one) => one.material && list.push(one));
    const seen = list.map((one) => one.visible);
    for (const one of list) one.visible = true;
    // Material by material: a graphics driver takes its time for each.
    for (const one of list) one.visible = false;
    const known = new Set();
    for (const one of list) {
      const key = [one.material]
        .flat()
        .map((material) => material.uuid)
        .join();
      if (known.has(key)) continue;
      known.add(key);
      one.visible = true;
      await renderer.compileAsync(scene, camera);
      one.visible = false;
      await breathe();
    }
    await this.film.warm(breathe);
    list.forEach((one, n) => (one.visible = seen[n]));
  }

  // Less for a small graphics card, or all of it again: the smoothing of the edges, the haze and the mirror of the floor.
  beauty({ edges = 4, haze = true, mirror = true } = {}) {
    this.film.smooth(edges);
    this.haze.mesh.visible = haze;
    this.floor.uniforms.on.value = mirror ? 1 : 0;
    this.renderer.shadowMap.needsUpdate = true;
  }

  // The camera goes where the picture is taken from.
  aim(time) {
    const { camera, view } = this;
    camera.fov = view.fov;
    PIXEL.value = (2 * Math.tan((view.fov * Math.PI) / 360)) / this.height;
    camera.position.copy(view.from);
    camera.up.set(Math.sin(view.roll), Math.cos(view.roll), 0);
    camera.lookAt(view.to);
    if (view.shake > 0) {
      const wave = (a, b) => Math.sin(time * a) * Math.sin(time * b + 1.3);
      const [x, y, z] = swingOf(view, camera.aspect);
      camera.rotation.x += wave(61, 23) * x;
      camera.rotation.y += wave(53, 29) * y;
      camera.rotation.z += wave(47, 19) * z;
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  draw(time) {
    const { camera, film, floor, renderer, scene } = this;
    this.aim(time);
    for (const one of [this.wall, this.tubes, this.crowd, this.haze, floor]) one.uniforms.time.value = time;
    this.rig.shared.time.value = time;
    this.board.crown.uniforms.time.value = time;
    film.set.time.value = time % 97;
    // Where a sharp picture of them lies over the hall, the board and the screen aren't here.
    const [board, panel] = [this.board.group, this.panel.group];
    const seen = [board.visible, panel.visible];
    if (this.bare) board.visible = panel.visible = false;
    // Only darts and moments throw shadows that move.
    renderer.shadowMap.autoUpdate = !this.bare && !this.still;
    floor.reflect(renderer, scene, camera, [this.crowd.mesh, this.haze.mesh, this.near]);
    film.draw(scene, camera);
    [board.visible, panel.visible] = seen;
  }

  destroy() {
    this.scene.traverse((one) => {
      one.geometry?.dispose?.();
      for (const material of [one.material].flat()) material?.dispose?.();
    });
    this.letters.destroy();
    this.film.destroy();
    this.floor.mirror.dispose();
    this.world.dispose();
    this.panel.destroy();
    this.renderer.dispose();
    // A browser has only so many contexts, and keeps one with all that is still in it until it cleans up on its own.
    this.renderer.forceContextLoss();
  }
}

/*
 * The screen of the hall: what the painter draws, as a picture that glows behind dark glass.
 */
export class Panel {
  constructor(quality) {
    this.group = new Group();
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.canvas.height = 8;
    this.pen = this.canvas.getContext("2d");
    this.texture = null;
    this.quality = quality;
    this.uniforms = {
      map: { value: null },
      power: { value: 1 },
      color: { value: new Color("#ffb52e") },
      off: { value: 0 },
      time: { value: 0 },
      shape: { value: [1, 1] },
    };
    this.glass = new Mesh(
      new PlaneGeometry(1, 1),
      new ShaderMaterial({
        uniforms: this.uniforms,
        vertexShader:
          "varying vec2 v; varying vec3 vN, vS; void main() { v = uv; vec4 at = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vS = normalize(-at.xyz); gl_Position = projectionMatrix * at; }",
        fragmentShader: /* glsl */ `
          varying vec2 v; varying vec3 vN, vS; uniform sampler2D map; uniform vec3 color; uniform float power, off, time; uniform vec2 shape;
          float h(float n) { return fract(sin(n) * 43758.5453); }
          void main() {
            vec2 p = v;
            float row = floor(p.y * 24.), dead = step(h(row * 3.1 + floor(time * 18.)) + .001, off * .9), slip = (h(row + floor(time * 22.)) - .5) * .12 * off;
            p.x += slip;
            vec4 t = texture2D(map, p); vec3 c = t.rgb * t.a * mix(1.1, 1.9, smoothstep(.55, 1., max(t.r, max(t.g, t.b)) * t.a));
            c *= (1. - dead) * (1. - smoothstep(.75, 1., off));
            vec2 q = (v - .5) * shape; float edge = max(abs(q.x) - shape.x * .5, abs(q.y) - shape.y * .5);
            vec3 back = mix(vec3(.004, .0045, .0065), color * .012, v.y * .6 + .2) ;
            float fresnel = pow(1. - abs(dot(vN, vS)), 3.);
            float sheen = smoothstep(.35, .0, abs(v.x * .8 + v.y * .5 - .72)) * .012;
            gl_FragColor = vec4(back * mix(1., .4, off) + c * power + fresnel * .05 + sheen * color, 1.);
          }`,
      }),
    );
    const metal = new MeshStandardMaterial({ color: "#1a1c22", metalness: 0.9, roughness: 0.32 });
    this.rim = new ShaderMaterial({
      uniforms: { color: this.uniforms.color, power: { value: 1 } },
      vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "uniform vec3 color; uniform float power; void main() { gl_FragColor = vec4(mix(color, vec3(1.), .3) * 3.6 * power, 1.); }",
    });
    this.edges = [];
    this.box = (material) => {
      const mesh = new Mesh(Panel.cube(), material);
      this.group.add(mesh);
      this.edges.push(mesh);
      return mesh;
    };
    this.back = this.box(metal);
    this.lines = [this.box(this.rim), this.box(this.rim)];
    this.legs = [this.box(metal), this.box(metal)];
    this.group.add(this.glass);
  }

  static cube() {
    Panel.shape ??= new BoxGeometry(1, 1, 1);
    return Panel.shape;
  }

  // Its size in the hall, and in pixels.
  size(width, height, pixels) {
    this.width = width;
    this.height = height;
    this.glass.scale.set(width, height, 1);
    this.uniforms.shape.value = [width, height];
    this.back.scale.set(width + 0.09, height + 0.09, 0.1);
    this.back.position.z = -0.056;
    for (const [n, line] of this.lines.entries()) {
      line.scale.set(width + 0.09, 0.014, 0.012);
      line.position.set(0, (n ? 1 : -1) * (height / 2 + 0.026), 0.004);
    }
    const [w, h] = [Math.max(8, Math.round(pixels * width)), Math.max(8, Math.round(pixels * height))];
    if (this.canvas.width === w && this.canvas.height === h && this.texture) return;
    this.canvas.width = w;
    this.canvas.height = h;
    this.texture?.dispose();
    this.texture = new CanvasTexture(this.canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.minFilter = LinearMipmapLinearFilter;
    this.texture.anisotropy = 8;
    this.uniforms.map.value = this.texture;
  }

  shown() {
    this.texture.needsUpdate = true;
  }

  // It stands on two legs, wherever it is.
  stand(x, y, z, turn) {
    this.group.position.set(x, y, z);
    this.group.rotation.y = turn;
    const down = y - this.height / 2 - FLOOR;
    for (const [n, leg] of this.legs.entries()) {
      leg.scale.set(0.09, Math.max(0.01, down), 0.05);
      leg.position.set((n ? 1 : -1) * this.width * 0.34, -this.height / 2 - down / 2, -0.09);
      leg.visible = down > 0.05;
    }
  }

  destroy() {
    this.texture?.dispose();
  }
}

/*
 * The number in front of the screen: solid digits that turn when it changes.
 */
export class Number3D {
  constructor(letters) {
    this.letters = letters;
    this.group = new Group();
    this.uniforms = { color: { value: new Color("#ffb52e") }, power: { value: 1 } };
    this.face = new MeshStandardMaterial({ color: "#cfd3da", metalness: 1, roughness: 0.2 });
    this.face.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { uGlow: this.uniforms.color, uPower: this.uniforms.power });
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vOwn; varying vec3 vOwnN;")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvOwn = position; vOwnN = normal;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vOwn; varying vec3 vOwnN; uniform vec3 uGlow; uniform float uPower;")
        .replace(
          "#include <emissivemap_fragment>",
          "float front = smoothstep(.94, .995, normalize(vOwnN).z); totalEmissiveRadiance += (mix(uGlow * 1.05, vec3(1.02, 1.0, .96), smoothstep(-.05, .72, vOwn.y)) * 1.12 * front + uGlow * .12) * uPower;",
        );
    };
    this.side = new MeshStandardMaterial({ color: "#30333c", metalness: 1, roughness: 0.28 });
    this.slots = [];
    this.text = null;
  }

  mesh(sign) {
    const body = this.letters.body(sign, { deep: 0.17, edge: 0.03, steps: 4 });
    if (!body) return null;
    const mesh = new Mesh(body, [this.face, this.side]);
    mesh.castShadow = false;
    return mesh;
  }

  // Shows a text at once, or turns to it.
  set(text, turn = false) {
    if (text === this.text) return;
    const { signs, width } = this.letters.line(text, 0.035);
    this.width = width;
    const old = this.slots;
    // Digits keep their place from the right, as the ones stay the ones.
    this.slots = signs.map(({ sign, x, width: wide }, n) => {
      const from = old[old.length - (signs.length - n)];
      const same = from && from.sign === sign;
      const slot = same ? from : { sign, group: new Group(), at: 0, before: null };
      if (!same) {
        const mesh = this.mesh(sign);
        if (mesh) {
          mesh.position.set(-wide / 2, -0.5, 0);
          slot.group.add(mesh);
        }
        this.group.add(slot.group);
        if (turn) {
          slot.at = -0.001;
          slot.wait = (signs.length - 1 - n) * 0.03;
          slot.before = from?.group ?? null;
          slot.group.visible = false;
        } else if (from) this.group.remove(from.group);
      }
      slot.x = x + wide / 2;
      if (same) old[old.indexOf(from)] = null;
      return slot;
    });
    for (const one of old) {
      if (!one) continue;
      // A score that comes while the one before still turns: the digit that was on its way out is gone now.
      if (one.before) this.group.remove(one.before);
      if (!this.slots.some((slot) => slot.before === one.group)) this.group.remove(one.group);
    }
    this.text = text;
    this.place();
  }

  place() {
    for (const slot of this.slots) slot.group.position.x = slot.x - this.width / 2;
  }

  // Goes on with what turns; returns whether something still does.
  move(delta) {
    let moving = false;
    for (const slot of this.slots) {
      if (slot.at === 0) continue;
      moving = true;
      slot.at = Math.min(0, slot.at) - delta;
      const t = (-slot.at - slot.wait) / 0.26;
      if (t < 0) continue;
      const out = Math.min(1, t / 0.45);
      const back = Math.min(1, Math.max(0, (t - 0.3) / 0.7));
      if (slot.before) {
        slot.before.rotation.x = -out * out * 1.7;
        slot.before.visible = out < 1;
      }
      const swing = 1 - Math.pow(1 - back, 3) * Math.cos(back * 5.2);
      slot.group.visible = t > 0.3;
      slot.group.rotation.x = (1 - swing) * 1.7;
      if (t >= 1) {
        slot.at = 0;
        slot.group.rotation.x = 0;
        if (slot.before) this.group.remove(slot.before);
        slot.before = null;
      }
    }
    return moving;
  }
}
