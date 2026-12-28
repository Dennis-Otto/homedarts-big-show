/*
 * The things of the small surprises: toys of shiny vinyl, large as a car, that stand, fall and drive in the hall. A
 * handful of shapes and materials, one pair of eyes, and one law of falling for all of them.
 */
import {
  BoxGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  Path,
  Shape,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  InstancedMesh,
} from "three";

export class Toys {
  constructor(world, letters) {
    this.world = world;
    this.letters = letters;
    this.paints = new Map();
    this.shapes = new Map();
  }

  // One paint for each color: vinyl as it comes, or metal.
  paint(color, { rough = 0.32, metal = 0, light = 0.9, glow = 0, double = false, clear = 0 } = {}) {
    if (clear) {
      const one = this.paint2(color, rough, metal, light, glow);
      Object.assign(one, { transparent: true, opacity: clear, depthWrite: false });
      return one;
    }
    if (double) {
      const one = this.paint2(this.golden ? "#ffb03a" : color, rough, this.golden ? 1 : metal, light, glow);
      one.side = DoubleSide;
      return one;
    }
    if (this.golden) return this.paint2("#ffb03a", 0.16, 1, 1.25, 0);
    return this.paint2(color, rough, metal, light, glow);
  }

  paint2(color, roughness, metalness, light, glow) {
    const key = [color, roughness, metalness, light, glow].join();
    if (!this.paints.has(key))
      this.paints.set(
        key,
        new MeshStandardMaterial({ color, roughness, metalness, envMap: this.world.texture, envMapIntensity: light, emissive: color, emissiveIntensity: glow }),
      );
    return this.paints.get(key);
  }

  keep(key, make) {
    if (!this.shapes.has(key)) this.shapes.set(key, make());
    return this.shapes.get(key);
  }

  mesh(geometry, paint, [x, y, z] = [0, 0, 0], turn = [0, 0, 0], scale = 1) {
    const one = new Mesh(geometry, paint);
    one.position.set(x, y, z);
    one.rotation.set(...turn);
    if (Array.isArray(scale)) one.scale.set(...scale);
    else one.scale.setScalar(scale);
    one.castShadow = one.receiveShadow = true;
    return one;
  }

  // Things that don't move, drawn in one go for each shape and paint. `shadow`: whether they throw one.
  pack(list, shadow = true) {
    const kinds = new Map();
    for (const one of list) {
      const key = `${one.geometry.uuid}${one.material.uuid}`;
      if (!kinds.has(key)) kinds.set(key, []);
      kinds.get(key).push(one);
    }
    return [...kinds.values()].map((same) => {
      const all = new InstancedMesh(same[0].geometry, same[0].material, same.length);
      same.forEach((one, n) => {
        one.updateMatrix();
        all.setMatrixAt(n, one.matrix);
      });
      all.castShadow = shadow;
      all.receiveShadow = true;
      all.frustumCulled = false;
      return all;
    });
  }

  ball(r, paint, at, scale) {
    return this.mesh(
      this.keep("ball", () => new SphereGeometry(1, 32, 20)),
      paint,
      at,
      undefined,
      Array.isArray(scale) ? scale.map((v) => v * r) : r * (scale ?? 1),
    );
  }

  rod(r, long, paint, at, turn, r2 = r) {
    return this.mesh(
      this.keep(`rod${(r2 / r).toFixed(2)}`, () => new CylinderGeometry(r2 / r, 1, 1, 24)),
      paint,
      at,
      turn,
      [r, long, r],
    );
  }

  pill(r, long, paint, at, turn) {
    return this.mesh(
      this.keep(`pill${(long / r).toFixed(1)}`, () => new CapsuleGeometry(1, long / r, 8, 20)),
      paint,
      at,
      turn,
      r,
    );
  }

  ring(r, thick, paint, at, turn, arc = Math.PI * 2) {
    return this.mesh(
      this.keep(`ring${(thick / r).toFixed(2)}|${arc}`, () => new TorusGeometry(1, thick / r, 14, 48, arc)),
      paint,
      at,
      turn,
      r,
    );
  }

  box(w, h, d, paint, at, turn) {
    return this.mesh(
      this.keep("box", () => new BoxGeometry(1, 1, 1)),
      paint,
      at,
      turn,
      [w, h, d],
    );
  }

  // A plate with round corners and a soft edge: `draw` fills a Shape, or it is a rectangle.
  slab(key, deep, edge, draw, paint, at, turn) {
    const geometry = this.keep(`slab${key}`, () => {
      const shape = new Shape();
      const holes = [];
      draw(shape, () => {
        const hole = new Path();
        holes.push(hole);
        return hole;
      });
      shape.holes.push(...holes);
      const made = new ExtrudeGeometry(shape, {
        depth: Math.max(0.001, deep - edge * 2),
        bevelEnabled: true,
        bevelSize: edge,
        bevelThickness: edge,
        bevelSegments: 4,
        curveSegments: 18,
        steps: 1,
      });
      made.translate(0, 0, -(deep - edge * 2) / 2);
      return made;
    });
    return this.mesh(geometry, paint, at, turn);
  }

  brick(w, h, d, r, paint, at, turn, edge = Math.min(d, r) * 0.35) {
    return this.slab(`${w}|${h}|${d}|${r}`, d, edge, (s) => rounded(s, w - edge * 2, h - edge * 2, r - edge), paint, at, turn);
  }

  turned(key, points, paint, at, turn) {
    return this.mesh(
      this.keep(
        `turned${key}`,
        () =>
          new LatheGeometry(
            points.map(([x, y]) => new Vector2(x, y)),
            36,
          ),
      ),
      paint,
      at,
      turn,
    );
  }

  // A pair of eyes that can look around, blink, and be sorry.
  eyes(size, gap, { lid = null } = {}) {
    const group = new Group();
    const white = this.paint2("#ffffff", 0.18, 0, 0.7, 0.12);
    const black = this.paint2("#08080a", 0.12, 0, 1, 0);
    group.pupils = [];
    group.lids = [];
    for (const side of [-1, 1]) {
      const eye = new Group();
      eye.position.x = side * gap * 0.5;
      eye.add(this.ball(size, white, [0, 0, 0], [1, 1.12, 0.62]));
      const look = new Group();
      look.add(
        this.ball(size * 0.46, black, [0, 0, size * 0.5], [1, 1.1, 0.5]),
        this.ball(size * 0.13, white, [size * 0.15, size * 0.2, size * 0.7], [1, 1, 0.5]),
      );
      eye.add(look);
      if (lid) {
        const cover = new Mesh(
          this.keep("lid", () => new SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2)),
          lid,
        );
        cover.scale.set(size * 1.08, size * 1.2, size * 0.72);
        cover.rotation.x = -1.2;
        eye.add(cover);
        group.lids.push(cover);
      }
      group.pupils.push(look);
      group.add(eye);
    }
    group.look = (x, y) => {
      for (const one of group.pupils) one.position.set(x * size * 0.42, y * size * 0.5, 0);
    };
    // 0 is wide open, 1 is shut.
    group.shut = (much, tilt = 0) => group.lids.forEach((one, n) => one.rotation.set(-1.35 + much * 1.5, 0, (n ? -1 : 1) * tilt));
    return group;
  }

  // A sign of the show's own letters on something.
  sign(text, size, paint, { deep = 0.06, edge = 0.012 } = {}) {
    const group = new Group();
    const { signs, width } = this.letters.line(text, 0.02);
    for (const { sign, x } of signs) {
      const body = this.letters.body(sign, { deep, edge, steps: 2 });
      if (body) group.add(this.mesh(body, paint, [x - width / 2, -0.5, 0]));
    }
    group.scale.setScalar(size);
    return group;
  }

  destroy() {
    for (const one of [...this.paints.values(), ...this.shapes.values()]) one.dispose();
  }
}

export function rounded(s, w, h, r) {
  const [x, y] = [w / 2, h / 2];
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);
  s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r);
  s.quadraticCurveTo(-x, -y, -x + r, -y);
}

/*
 * The law of falling, as a formula: thrown from `from` with `speed`, back to the floor, up again with a part of it, until it lies.
 * Returns the place and how flat it is pressed: { x, y, z, press, rest }.
 */
export function thrown(t, { from, speed, floor, fall = 9, bounce = 0.42, times = 4 }) {
  let [y, v, left] = [from[1], speed[1], Math.max(0, t)];
  let [passed, slow] = [0, 1];
  for (let n = 0; ; n += 1) {
    const down = (v + Math.sqrt(Math.max(0, v * v + 2 * fall * (y - floor)))) / fall;
    if (left <= down || n >= times) {
      const rest = n >= times;
      const now = rest ? floor : y + v * left - 0.5 * fall * left * left;
      passed += rest ? 0 : left * slow;
      const near = n === 0 ? 1 : left / 0.12;
      return {
        x: from[0] + speed[0] * passed,
        y: now,
        z: from[2] + speed[2] * passed,
        press: n > 0 ? Math.max(0, 1 - near) * Math.pow(bounce, n - 1) : 0,
        rest,
        turn: passed,
        bounced: n,
      };
    }
    left -= down;
    passed += down * slow;
    slow *= 0.72;
    v = (fall * down - v) * bounce;
    y = floor;
  }
}
