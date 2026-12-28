/*
 * The glass of the picture, which a dart can crack. A star of long cracks and the rings between them, as glass breaks: each piece is
 * a body of its own, so it can fall as well. One mesh, and what moves is a formula.
 */
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Mesh, ShaderMaterial } from "three";

// Always the same numbers for the same seed.
export const chanceOf = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const RINGS = [0.035, 0.085, 0.16, 0.26, 0.4, 0.58, 0.82, 1.15, 1.6, 2.3, 3.4];

// A glass `wide` and `high` in the measure of the hall, which breaks from (x, y) on.
export class Glass {
  constructor(wide, high, x, y, { seed = 7, spokes = 15, size = 1 } = {}) {
    const chance = chanceOf(seed);
    const [places, middles, tells] = [[], [], []];
    const turns = Array.from({ length: spokes }, (_, n) => ((n + 0.75 * (chance() - 0.5)) / spokes) * Math.PI * 2);
    // Where the spokes and the rings meet.
    const net = [0, ...RINGS].map((r, k) =>
      turns.map((_, n) => {
        const far = r * size * high * 0.5 * (1 + (k > 0 ? 0.42 * (chance() - 0.5) : 0));
        const turn = turns[n] + (k > 1 ? (0.3 / k) * (chance() - 0.5) : 0);
        return [x + Math.sin(turn) * far, y + Math.cos(turn) * far];
      }),
    );
    const inside = ([a, b]) => Math.abs(a) < wide * 0.56 && Math.abs(b) < high * 0.56;
    // Which rings are there: near the middle nearly all, further out only a few. Some cracks go to the edge, others end before.
    const ringed = RINGS.map((_, k) => turns.map(() => (chance() < 0.9 - k * 0.13 || (k > 5 && chance() < 0.12) ? 0.35 + 0.5 * chance() : 0)));
    const reach = turns.map((_, n) => (n % 2 ? 3 + Math.floor(chance() * 4) : chance() < 0.75 ? 99 : 7));
    for (let k = 1; k < net.length; k += 1)
      for (let n = 0; n < spokes; n += 1) {
        const next = (n + 1) % spokes;
        const ring = [net[k - 1][n], net[k][n], net[k][next], net[k - 1][next]];
        if (!ring.some(inside)) continue;
        const middle = [0, 1].map((axis) => ring.reduce((sum, one) => sum + one[axis], 0) / 4);
        const luck = [chance(), chance(), chance()];
        const strong = [k <= reach[n] ? 1 : 0, ringed[k - 1][n], k <= reach[next] ? 1 : 0, k > 1 ? ringed[k - 2][n] : 0];
        ring.forEach((one, side) => {
          const two = ring[(side + 1) % 4];
          const long = Math.hypot(two[0] - one[0], two[1] - one[1]);
          if (long < 1e-5) return;
          const deep = Math.abs((two[0] - one[0]) * (middle[1] - one[1]) - (two[1] - one[1]) * (middle[0] - one[0])) / long;
          for (const [place, near] of [
            [middle, deep],
            [one, 0],
            [two, 0],
          ]) {
            places.push(place[0], place[1], 0);
            middles.push(...middle, luck[0], luck[1]);
            tells.push(near, strong[side], luck[2], Math.hypot(place[0] - x, place[1] - y) / (high * 0.5));
          }
        });
      }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(places, 3));
    geometry.setAttribute("middle", new Float32BufferAttribute(middles, 4));
    geometry.setAttribute("tell", new Float32BufferAttribute(tells, 4));
    this.uniforms = { grown: { value: 0 }, fall: { value: -1 }, high: { value: high }, power: { value: 1 } };
    const material = new ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      vertexShader: /* glsl */ `
        attribute vec4 middle, tell; uniform float fall, high; varying vec4 vTell; varying float vLuck, vTurn, vFar; varying vec2 vAt;
        mat3 around(vec3 a, float s, float c) { float o = 1. - c; return mat3(o*a.x*a.x+c, o*a.x*a.y+a.z*s, o*a.z*a.x-a.y*s, o*a.x*a.y-a.z*s, o*a.y*a.y+c, o*a.y*a.z+a.x*s, o*a.z*a.x+a.y*s, o*a.y*a.z-a.x*s, o*a.z*a.z+c); }
        void main() {
          vTell = tell; vLuck = middle.z; vec3 at = position; vAt = position.xy; vTurn = 0.; vFar = 0.;
          float t = fall - middle.w * .55 - tell.w * .0;
          if (fall >= 0. && t > 0.) {
            vec3 axis = normalize(vec3(middle.z - .5, middle.w - .5, .3 * (middle.z - middle.w)) + 1e-3); float turn = t * (2. + 7. * middle.z); vTurn = turn;
            at = around(axis, sin(turn), cos(turn)) * (at - vec3(middle.xy, 0.)); at += vec3(middle.xy, 0.);
            at.x += (middle.x) * t * .5; at.y += (.35 * middle.z * t - 2.6 * t * t) * high; at.z += (middle.w - .7) * t * .25 * high; vFar = t;
          }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.);
        }`,
      fragmentShader: /* glsl */ `
        uniform float grown, fall, power; varying vec4 vTell; varying float vLuck, vTurn, vFar; varying vec2 vAt;
        void main() {
          float there = fall >= 0. ? 1. : smoothstep(grown, grown - .04, vTell.w); if (there <= 0.) discard;
          float w = fwidth(vTell.x), wide = mix(2.4, 1.1, smoothstep(0., 1.4, vTell.w)) * w;
          float line = (1. - smoothstep(wide * .5, wide, vTell.x)) * vTell.y, dark = (1. - smoothstep(wide, wide * 3.2, vTell.x)) * vTell.y;
          // Each piece leans a little, so each mirrors another lamp of the hall.
          float glint = pow(vLuck, 5.) * .32 * (.5 + .5 * sin(vAt.x * 9. + vAt.y * 17. + vLuck * 40.)) + step(.0001, vFar) * (.07 + .5 * pow(abs(sin(vTurn * 1.3 + vLuck * 6.)), 12.));
          float a = max(line * .95, glint); vec3 c = mix(vec3(.62, .78, .95), vec3(1.05), line);
          float shade = dark * .4 * (1. - a); gl_FragColor = vec4(c * a / max(a + shade, 1e-3), (a + shade) * there * power);
        }`,
    });
    this.mesh = new Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 20;
  }

  destroy() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
