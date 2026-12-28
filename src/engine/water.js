/*
 * Water in the hall. It stands before the lens as behind the glass of an aquarium: a line with waves that climbs, and below it the
 * green, the light that dances, and bubbles. One plane and a formula, so a flood costs nothing.
 */
import { Mesh, PlaneGeometry, ShaderMaterial } from "three";
import { NOISE } from "./arena.js";

export class Water {
  // `wide` and `high` are those of the picture, as far away from the lens as this stands.
  constructor(wide, high) {
    this.uniforms = {
      level: { value: 0 }, // 0 is the lower edge of the picture, 1 the upper one
      time: { value: 0 },
      slosh: { value: 0 },
      dark: { value: 0 },
      wide: { value: wide / high },
    };
    const material = new ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      vertexShader: "varying vec2 p; void main() { p = uv * 1.2 - .1; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: /* glsl */ `
        uniform float level, time, slosh, dark, wide; varying vec2 p;
        ${NOISE}
        float bubbles(vec2 at, float many, float fast, float seed) {
          vec2 q = at * many; float row = floor(q.x), own = fract(sin(row * 91.7 + seed) * 4375.5); q.y -= time * fast * (.6 + own);
          vec2 cell = vec2(row, floor(q.y)), in1 = fract(q) - .5; vec4 h = fract(sin(vec4(dot(cell, vec2(12.9, 78.2)), dot(cell, vec2(39.3, 11.1)), dot(cell, vec2(73.1, 52.2)), 1.) + seed) * 43758.5);
          if (h.x > .22) return 0.;
          float r = .06 + .16 * h.y, d = length(in1 - (h.zy - .5) * .5 - vec2(.06 * sin(time * 5. + h.x * 40.), 0.));
          return smoothstep(r, r * .8, d) * (.12 + .9 * smoothstep(r * .55, r * .95, d)) + smoothstep(r * .35, 0., length(in1 - (h.zy - .5) * .5 - r * .4)) * .8;
        }
        void main() {
          float x = (p.x - .5) * wide, deep = level + .014 * sin(x * 7. + time * 3.1) + .008 * sin(x * 17. - time * 4.6) + slosh * x - p.y;
          float line = exp(-abs(deep) * 90.), over = smoothstep(-.03, 0., deep) * (1. - step(0., deep));
          if (deep < 0.) { float a = over * .5 + line * .9; gl_FragColor = vec4(mix(vec3(.35, .8, .9), vec3(1.1), line), min(1., a)); return; }
          float low = smoothstep(0., 1.15, deep);
          vec3 c = mix(vec3(.02, .32, .42), vec3(.004, .08, .19), low); float a = mix(.26, .58, low);
          c = mix(c, vec3(.002, .02, .05), dark * .85); a = mix(a, .84, dark);
          // Light that falls in from above, and what the waves make of it.
          vec2 q = vec2(x * 3.2 + p.y * .7, p.y * 3.2);
          float web = pow(1. - abs(noise(q * 1.7 + vec2(time * .5, time * .3)) - noise(q * 1.9 - vec2(time * .4, -time * .35) + 7.)), 16.);
          float rays = pow(noise(vec2(x * 5. + (p.y - 1.) * 2.2, time * .35)), 3.) * smoothstep(1., 0., deep);
          vec3 light = (vec3(.35, .8, .75) * web * .22 * (1. - low * .7) + vec3(.4, .9, .9) * rays * .5) * (1. - dark * .93);
          float drops = bubbles(vec2(x, p.y), 7., .9, 3.) + bubbles(vec2(x, p.y), 13., .8, 11.) * .6;
          light += vec3(.6, .95, 1.) * drops * .45 * (1. - dark * .4) * smoothstep(0., .04, deep);
          light += vec3(.8, 1., 1.) * line * .9;
          gl_FragColor = vec4(c + light / a, a);
        }`,
    });
    this.mesh = new Mesh(new PlaneGeometry(wide * 1.2, high * 1.2), material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 18;
  }

  destroy() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
