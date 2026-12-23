/*
 * What flies: paper, sparks, fire, smoke and rays. Each is one mesh, and the place of each piece is a formula of
 * the time, so a thousand of them cost the processor nothing, and any second can be drawn at once.
 */
import { AdditiveBlending, Color, DoubleSide, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, PlaneGeometry, ShaderMaterial, Vector3 } from "three";
import { chanceOf, FLOOR, NOISE } from "./arena.js";

// How large a pixel is at a distance of one: nothing gets thinner than that, only fainter.
export const PIXEL = { value: 0.0005 };

function many(count, width, height, segments = 1) {
  const geometry = new InstancedBufferGeometry();
  const plane = new PlaneGeometry(width, height, 1, segments);
  geometry.index = plane.index;
  for (const key of ["position", "uv"]) geometry.setAttribute(key, plane.attributes[key]);
  geometry.instanceCount = count;
  return geometry;
}
const chances = (count, size, seed) => {
  const chance = chanceOf(seed);
  return new InstancedBufferAttribute(Float32Array.from({ length: count * size }, chance), size);
};

/*
 * Paper: shot out of cannons, slowed by the air, and then it sails down and turns. Foil flashes when it
 * faces the light.
 */
export class Paper {
  constructor(count = 1600) {
    const geometry = many(count, 0.075, 0.115);
    geometry.setAttribute("a", chances(count, 4, 3));
    geometry.setAttribute("b", chances(count, 4, 4));
    this.count = count;
    this.uniforms = {
      time: { value: -1 }, // since the shot, below 0 is nothing
      power: { value: 1 },
      mode: { value: 0 }, // 0 from cannons at the sides, 1 from above as rain
      colors: { value: [new Color("#ffb52e"), new Color("#ffffff"), new Color("#4b2bff"), new Color("#ff3d81")] },
      light: { value: 1 },
      spread: { value: 1 },
    };
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        side: DoubleSide,
        vertexShader: /* glsl */ `
          attribute vec4 a, b; uniform float time, mode, spread; uniform vec3 colors[4]; varying vec3 vC; varying float vFlash, vOn;
          mat3 turn(vec3 axis, float t) { float s = sin(t), c = cos(t); vec3 u = normalize(axis); return mat3(c) + s * mat3(0., u.z, -u.y, -u.z, 0., u.x, u.y, -u.x, 0.) + (1. - c) * outerProduct(u, u); }
          void main() {
            float t = time - a.w * mix(.35, 5., mode); vOn = step(0., t); t = max(t, 0.);
            float side = a.x < .5 ? -1. : 1.; vec3 p;
            if (mode < .5) {
              vec3 from = vec3(side * (6.2 + b.x), ${FLOOR} + .1, -1.5 + b.y * 3.);
              vec3 v = vec3(-side * (3.5 + a.y * 9.) * spread, 10. + a.z * 9., (b.z - .45) * 9.); float k = 1.5;
              p = from + v * (1. - exp(-k * t)) / k; float fall = .55 + b.w * .55; p.y -= fall * (t - (1. - exp(-k * t)) / k);
            } else p = vec3((a.x * 2. - 1.) * 9. * spread, 7.5 - t * (.7 + b.w * .6), -5. + a.y * 11.);
            float sway = t * (1.4 + b.x * 1.6) + b.y * 6.28; p.x += sin(sway) * .22; p.z += cos(sway * .8) * .22;
            float low = ${FLOOR} + .012 + b.z * .01; float down = step(p.y, low); p.y = max(p.y, low);
            mat3 r = turn(vec3(b.x - .5, .35, b.y - .5), t * (3. + b.z * 7.) * (1. - down * .0) + b.w * 6.28);
            if (down > .5) r = turn(vec3(1., 0., 0.), 1.5707963) ;
            vec3 n = r * vec3(0., 0., 1.); vec4 at = viewMatrix * vec4(p + r * (position * (.75 + b.w * .6)), 1.);
            vec3 h = normalize(normalize(vec3(.3, .8, .5)) + normalize(cameraPosition - p)); vFlash = pow(abs(dot(n, h)), 26.) * 7. + .32 + .5 * abs(n.z);
            vC = colors[int(floor(a.z * 3.999))]; gl_Position = vOn > .5 ? projectionMatrix * at : vec4(9., 9., 9., 1.);
          }`,
        fragmentShader:
          "uniform float light, power; varying vec3 vC; varying float vFlash; void main() { gl_FragColor = vec4(vC * vFlash * light * power, 1.); }",
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
  }

  at(time) {
    this.uniforms.time.value = time;
    this.mesh.visible = time >= 0;
  }
}

/*
 * Sparks: thin lines of glowing metal, long where they are fast. `burst` throws them out of a point, `fountain`
 * keeps them coming out of machines on the floor.
 */
export class Sparks {
  constructor(count = 900, seed = 8) {
    const geometry = many(count, 1, 1);
    geometry.setAttribute("a", chances(count, 4, seed));
    geometry.setAttribute("b", chances(count, 4, seed + 1));
    this.uniforms = {
      time: { value: -1 },
      from: { value: new Vector3() },
      way: { value: new Vector3(0, 1, 0) },
      fast: { value: 6 },
      wide: { value: 1 },
      fall: { value: 5.5 },
      life: { value: 1.1 },
      fountain: { value: 0 },
      long: { value: 3 },
      places: { value: [0, 0, 0, 0, 0, 0].map(() => new Vector3()) },
      jets: { value: 1 },
      power: { value: 1 },
      heat: { value: new Color("#ffb347") },
      size: { value: 1 },
      pixel: PIXEL,
    };
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: { ...this.uniforms },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        side: DoubleSide,
        vertexShader: /* glsl */ `
          attribute vec4 a, b; uniform float time, fast, wide, fall, life, fountain, jets, size, pixel; uniform vec3 from, way, places[6]; uniform float long1; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() {
            float life1 = life * (.45 + a.w * .75), t = time - b.w * mix(.03, 1., 0.); vec3 start = from;
            if (fountain > .5) { float cycle = life1; float run = time - b.w * life1; if (run < 0.) t = -1.; else t = mod(run, cycle); if (time > long1 && time - t > long1) t = -1.; start = places[int(floor(a.x * jets * .9999))]; }
            vec3 any = vec3(a.x * 2. - 1., a.y * 2. - 1., a.z * 2. - 1.); if (fountain > .5) any = vec3(b.x * 2. - 1., (a.y - .5), b.y * 2. - 1.);
            any = normalize(any + 1e-4) * pow(b.z, .4); vec3 v = (normalize(way + any * wide)) * fast * (.35 + .8 * a.y);
            float k = .9; vec3 p = start + v * (1. - exp(-k * t)) / k; p.y -= .5 * fall * t * t; vec3 now = v * exp(-k * t); now.y -= fall * t;
            float bounce = ${FLOOR} + .01; if (p.y < bounce) { p.y = bounce + (bounce - p.y) * .25; now.y *= -.3; }
            vAge = t / life1; vHot = a.z;
            vec4 at = viewMatrix * vec4(p, 1.); vec3 way1 = (viewMatrix * vec4(now, 0.)).xyz; vec2 d = way1.xy; float l = length(d); d = l > 1e-3 ? d / l : vec2(0., 1.);
            float along = .012 + length(now) * (.012 + .022 * b.x) * size, across = .0042 * size * (1.3 - vAge * .8) * (.6 + .8 * b.y); float least = pixel * -at.z * .75; vThin = min(1., across / least); across = max(across, least); at.xy += d * position.y * along + vec2(-d.y, d.x) * position.x * across * 2.;
            vAcross = position.x * 2.; vAlong = position.y + .5; gl_Position = (t < 0. || vAge > 1.) ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 heat; uniform float power; varying float vAge, vAcross, vAlong, vHot, vThin;
          void main() { float a = (1. - vAcross * vAcross) * smoothstep(0., .5, vAlong) * smoothstep(1., .92, vAlong) * (1. - vAge * vAge); vec3 c = mix(vec3(1., .93, .8), heat, smoothstep(0., .45, vAge)); c = mix(c, heat * vec3(1., .35, .18), smoothstep(.5, 1., vAge)); gl_FragColor = vec4(c * a * vThin * power * (5. + 26. * vHot * vHot * (1. - vAge)), 1.); }`,
      }),
    );
    this.mesh.material.uniforms.long1 = this.uniforms.long;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
    this.mesh.visible = false;
  }

  burst(x, y, z, { fast = 6, wide = 1, fall = 5.5, life = 1.1, way = [0, 0.2, 1], heat = "#ffb347", power = 1, size = 1 } = {}) {
    const u = this.uniforms;
    u.fountain.value = 0;
    u.from.value.set(x, y, z);
    u.way.value.set(...way);
    Object.assign(u.fast, { value: fast });
    Object.assign(u.wide, { value: wide });
    Object.assign(u.fall, { value: fall });
    Object.assign(u.life, { value: life });
    Object.assign(u.power, { value: power });
    Object.assign(u.size, { value: size });
    u.heat.value.set(heat);
    return this;
  }

  // Machines on the floor, as many as there are places.
  fountain(places, { fast = 9, long = 3, heat = "#ffd9a0", power = 1, wide = 0.16, fall = 5, life = 1.25 } = {}) {
    const u = this.uniforms;
    u.fountain.value = 1;
    places.forEach((place, n) => u.places.value[n].set(...place));
    u.jets.value = places.length;
    u.way.value.set(0, 1, 0);
    for (const [key, value] of Object.entries({ fast, long, power, wide, fall, life, size: 0.9 })) u[key].value = value;
    u.heat.value.set(heat);
    return this;
  }

  at(time) {
    this.uniforms.time.value = time;
    this.mesh.visible = time >= 0;
  }
}

/* Columns of fire: burning gas that rises, eats itself, and is gone. */
export class Fire {
  constructor(count = 6) {
    const geometry = many(count, 1, 1);
    geometry.setAttribute("place", new InstancedBufferAttribute(new Float32Array(count * 4), 4));
    this.count = count;
    this.uniforms = { time: { value: -1 }, power: { value: 1 }, tall: { value: 4.2 }, cold: { value: 0 }, color: { value: new Color("#ff7a18") } };
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        side: DoubleSide,
        vertexShader: /* glsl */ `
          attribute vec4 place; uniform float time, tall; varying vec2 v; varying float vT, vSeed;
          void main() {
            v = uv; vT = time - place.w; vSeed = place.x * 3.7 + place.z; vec3 right = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0]));
            vec3 p = place.xyz + right * position.x * tall * .62 + vec3(0., (position.y + .5) * tall * 1.15, 0.); gl_Position = vT < 0. || vT > 1.5 ? vec4(9., 9., 9., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.);
          }`,
        fragmentShader: /* glsl */ `
          uniform float power, cold; uniform vec3 color; varying vec2 v; varying float vT, vSeed; ${NOISE}
          void main() {
            float rise = 1. - exp(-vT * 7.), out1 = smoothstep(.45, 1.35, vT); vec2 p = vec2((v.x - .5) * 2., v.y);
            float curl = cloud(vec2(p.x * 2.2 + vSeed, p.y * 2.6 - vT * 5.5)), fine = cloud(vec2(p.x * 6. - vSeed, p.y * 6. - vT * 9.));
            p.x += (curl - .5) * .75 * p.y; float wide = .11 + .42 * smoothstep(0., .9, p.y) * rise;
            float body = 1. - abs(p.x) / wide; body += (fine - .55) * 1.5 * (.25 + p.y); float top = rise * 1.02 + (curl - .5) * .5;
            float d = smoothstep(.0, .75, body) * smoothstep(top, top - .35, p.y) * smoothstep(0., .03, p.y); d *= 1. - smoothstep(.0, 1., out1 * 1.5 + (fine - .5) * .8 - (1. - p.y) * .2);
            vec3 c = mix(vec3(1., .09, .01), color, smoothstep(.1, .5, d)); c = mix(c, vec3(1., .78, .4), smoothstep(.45, 1., d)); c = mix(c, vec3(.75, .88, 1.) * .4, cold);
            gl_FragColor = vec4(c * d * d * power * mix(9., 2.2, cold), 1.);
          }`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    this.mesh.visible = false;
  }

  // Where they stand, and when each begins: [x, z, after].
  set(places) {
    const { place } = this.mesh.geometry.attributes;
    for (let n = 0; n < this.count; n += 1) place.setXYZW(n, places[n]?.[0] ?? 0, FLOOR, places[n]?.[1] ?? 0, places[n]?.[2] ?? 99);
    place.needsUpdate = true;
    return this;
  }

  at(time) {
    this.uniforms.time.value = time;
    this.mesh.visible = time >= 0;
  }
}

/* A wheel of light behind something great, and the breath of light when it lands. */
export class Rays {
  constructor() {
    this.uniforms = { color: { value: new Color("#ffb52e") }, power: { value: 0 }, time: { value: 0 }, open: { value: 1 }, count: { value: 14 } };
    this.mesh = new Mesh(
      new PlaneGeometry(1, 1),
      new ShaderMaterial({
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader: "varying vec2 v; void main() { v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: /* glsl */ `
          varying vec2 v; uniform vec3 color; uniform float power, time, open, count; ${NOISE}
          void main() {
            float r = length(v), a = atan(v.y, v.x), s = 0.;
            s += pow(.5 + .5 * sin(a * count + time * .5), 3.) * (.8 + .2 * noise(vec2(a * 3., time * .4))); s += pow(.5 + .5 * sin(a * (count - 5.) - time * .33 + 1.), 5.) * .6;
            float fall = smoothstep(1., .1, r / max(open, .01)); gl_FragColor = vec4(mix(color, vec3(1.), .5 * exp(-r * 5.)) * (s * fall * fall + exp(-r * 6. / max(open, .01)) * 1.4) * power, 1.);
          }`,
      }),
    );
    this.mesh.renderOrder = 2;
    this.mesh.visible = false;
  }

  set(x, y, z, size, power, open = 1) {
    this.mesh.visible = power > 0.003;
    this.mesh.position.set(x, y, z);
    this.mesh.scale.setScalar(size);
    this.uniforms.power.value = power;
    this.uniforms.open.value = open;
  }
}

/* Smoke that something heavy presses out of the floor. */
export class Smoke {
  constructor(count = 46) {
    const geometry = many(count, 1, 1);
    geometry.setAttribute("a", chances(count, 4, 21));
    this.uniforms = {
      time: { value: -1 },
      from: { value: new Vector3() },
      wide: { value: 3 },
      reach: { value: 3.4 },
      color: { value: new Color("#ffb52e") },
      second: { value: new Color("#4b2bff") },
      power: { value: 1 },
    };
    this.mesh = new Mesh(
      geometry,
      new ShaderMaterial({
        uniforms: this.uniforms,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        vertexShader: /* glsl */ `
          attribute vec4 a; uniform float time, wide, reach; uniform vec3 from; varying vec2 v; varying float vAge, vSeed;
          void main() {
            v = uv; float t = max(time, 0.) - a.w * .08; vAge = t / (1.5 + a.z); vSeed = a.x * 40.; float k = 1. - exp(-t * 3.2), side = a.x * 2. - 1.;
            vec3 p = from + vec3(side * wide + side * k * reach, .12 + k * (.15 + a.z * .5) + t * .1, (a.y - .35) * k * reach); float size = .5 + k * (1.3 + a.w) + t * .25;
            vec4 at = viewMatrix * vec4(p, 1.); at.xy += position.xy * size * vec2(1.3, 1.); gl_Position = t < 0. || vAge > 1. ? vec4(9., 9., 9., 1.) : projectionMatrix * at;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 color, second; uniform float power; varying vec2 v; varying float vAge, vSeed; ${NOISE}
          void main() { vec2 p = v - .5; float n = cloud(p * 3. + vSeed), a = smoothstep(.5, .05, length(p) + (n - .5) * .45) * pow(1. - vAge, 1.6) * smoothstep(0., .06, vAge); gl_FragColor = vec4(mix(second, color, clamp(v.y + n - .5, 0., 1.)) * (.18 + n * .5) * power, a * .42); }`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    this.mesh.visible = false;
  }

  at(time) {
    this.uniforms.time.value = time;
    this.mesh.visible = time >= 0 && time < 2.6;
  }
}
