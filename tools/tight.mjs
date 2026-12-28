/* The shaders are half of three.js, and a graphics card needs neither their comments nor their spaces. */
const SHADER = /^((?:var|const) \w+ = )("(?:[^"\\]|\\.)*");$/gm;

// A line with a # keeps its spaces, as "#define A (x)" means something else than "#define A(x)", and so do + and -, as "a - -b" does.
const line = (text) => (text.startsWith("#") ? text : text.replace(/ ?([=*/%,;:?(){}<>&|!]) ?/g, "$1"));

export const tight = (glsl) =>
  glsl
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .split("\n")
    .map((text) =>
      line(
        text
          .replace(/\/\/.*/, "")
          .replace(/\s+/g, " ")
          .trim(),
      ),
    )
    .filter(Boolean)
    .join("\n");

const isShader = (text) => /^\s*#(?:include|if|ifdef|ifndef|define) |\bvoid main\b|\bgl_|\bvec[234]\b/m.test(text);

export const shadersOf = (code) => [...code.matchAll(SHADER)].map((found) => JSON.parse(found[2])).filter(isShader);

export const tightShaders = (code) =>
  code.replace(SHADER, (all, head, text) => {
    const glsl = JSON.parse(text);
    return isShader(glsl) ? `${head}${JSON.stringify(tight(glsl))};` : all;
  });
