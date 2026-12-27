/* Words of metal: each letter a body of its own that can fall, turn and break. */
import { Color, Group, Mesh, MeshStandardMaterial } from "three";

export class Metals {
  constructor(world) {
    const metal = (color, roughness, light, more = {}) =>
      new MeshStandardMaterial({ color, metalness: 1, roughness, envMap: world.texture, envMapIntensity: light, ...more });
    this.gold = metal("#ffb03a", 0.13, 1.25, { emissive: "#ff8a10", emissiveIntensity: 0.05 });
    this.goldSide = metal("#8f4c0a", 0.26, 0.8);
    this.silver = metal("#dfe5f0", 0.16, 1.4, { emissive: "#8fa8ff", emissiveIntensity: 0.03 });
    this.silverSide = metal("#666f82", 0.28, 1);
    this.red = metal("#ff3a2e", 0.24, 1.3, { emissive: "#ff1a08", emissiveIntensity: 0.35 });
    this.redSide = metal("#7a120c", 0.35, 0.9);
    this.black = metal("#24262e", 0.3, 1);
    // Fine scratches: light doesn't run over cast metal like over glass.
    for (const one of [this.gold, this.silver, this.red])
      one.onBeforeCompile = (shader) => {
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vOwn;")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvOwn = position;");
        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying vec3 vOwn; float mHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float mNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mHash(i), mHash(i + vec2(1., 0.)), f.x), mix(mHash(i + vec2(0., 1.)), mHash(i + vec2(1., 1.)), f.x), f.y); }",
          )
          .replace(
            "#include <roughnessmap_fragment>",
            "float roughnessFactor = roughness + .035 * mNoise(vOwn.xy * vec2(3., 120.)) + .03 * mNoise(vOwn.xy * 190.);",
          )
          .replace(
            "#include <normal_fragment_maps>",
            "normal = normalize(normal + (viewMatrix * vec4((vOwn.x - .45) * .16, (vOwn.y - .5) * .62, 0., 0.)).xyz * step(.5, abs(normal.z)) + vec3(mNoise(vOwn.xy * 4.) - .5, mNoise(vOwn.xy * 4. + 9.) - .5, 0.) * .03);",
          );
      };
  }

  // The metal of a player: polished, in the own color.
  own(color) {
    this.mine ??= [this.silver.clone(), this.silverSide.clone()];
    const [front, side] = this.mine;
    front.onBeforeCompile = this.silver.onBeforeCompile;
    front.color.set(color).lerp(new Color("#ffffff"), 0.12);
    front.emissive.set(color);
    front.emissiveIntensity = 0.12;
    side.color.set(color).multiplyScalar(0.4);
    return this.mine;
  }

  // The lamps run along the metal.
  shine(turn) {
    for (const one of Object.values(this).flat()) one.envMapRotation?.set?.(0, turn, 0);
  }

  destroy() {
    for (const one of Object.values(this).flat()) one.dispose?.();
  }
}

export class Word {
  constructor(letters, text, { front, side, deep = 0.34, edge = 0.035, space = 0.03, steps = 5 } = {}) {
    this.group = new Group();
    const { signs, width } = letters.line(text, space);
    this.width = width;
    this.letters = [];
    for (const { sign, x, width: wide } of signs) {
      const body = letters.body(sign, { deep, edge, steps });
      const one = new Group();
      one.position.set(x + wide / 2 - width / 2, 0, 0);
      one.home = one.position.clone();
      one.wide = wide;
      if (body) {
        const mesh = new Mesh(body, [front, side ?? front]);
        mesh.position.set(-wide / 2, 0, 0);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        one.add(mesh);
      }
      this.letters.push(one);
      this.group.add(one);
    }
  }

  // How large it can be in a place of this width, at most `high`.
  fit(width, high) {
    return Math.min(high, width / Math.max(0.5, this.width));
  }

  // Fills such a place: `size` is its scale, and `rise` how high it is. Where there is more height than width, on an upright screen
  // (`tall`), the letters are higher than they are wide, as on a poster.
  fill(width, high, tall = 0) {
    this.size = this.fit(width, high);
    this.rise = this.size + (Math.min(high, this.size * 1.55) - this.size) * tall;
    this.group.scale.set(this.size, this.rise, this.size);
    return this;
  }
}
export { Color };
