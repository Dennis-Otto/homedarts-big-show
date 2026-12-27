/*
 * A graphics card that draws nothing and keeps books: which pictures and buffers are there, and how often a picture buffer was
 * made or got another size. So the tests see what the hall takes of a real one, and no test depends on how fast it is.
 */
const NAMES = ["Buffer", "Texture", "Framebuffer", "Renderbuffer", "VertexArray"];

export function graphics() {
  const books = { contexts: 0, there: new Set(), made: 0 };
  const context = () => {
    books.contexts += 1;
    const things = new Set();
    const numbers = new Map();
    const lost = {
      loseContext() {
        for (const one of things) books.there.delete(one);
        books.contexts -= 1;
      },
    };
    const own = {
      getContextAttributes: () => ({ alpha: false }),
      getParameter: (key) => (key === "VERSION" ? "WebGL 2.0" : /_BOX|VIEWPORT/.test(key) ? [0, 0, 1, 1] : 32),
      getExtension: (name) => (name === "WEBGL_lose_context" ? lost : /float|anisotropic/.test(name) ? {} : null),
      getShaderPrecisionFormat: () => ({ precision: 23 }),
      getProgramParameter: (program, key) => (/ACTIVE/.test(key) ? 0 : true),
      getShaderParameter: () => true,
      getProgramInfoLog: () => "",
      getShaderInfoLog: () => "",
      getSupportedExtensions: () => [],
      checkFramebufferStatus: () => "FRAMEBUFFER_COMPLETE",
      isContextLost: () => false,
      getError: () => 0,
    };
    for (const name of NAMES) {
      own[`create${name}`] = () => {
        const thing = { name };
        things.add(thing);
        books.there.add(thing);
        return thing;
      };
      own[`delete${name}`] = (thing) => books.there.delete(thing);
    }
    for (const name of ["texStorage2D", "renderbufferStorage", "renderbufferStorageMultisample"]) own[name] = () => (books.made += 1);
    // Without anything to put into it, a picture is one to draw into.
    own.texImage2D = (...how) => (books.made += how.at(-1) === null ? 1 : 0);
    // Every other name in capitals is a number of its own, given here as the name itself, and every other one draws or sets something.
    return new Proxy(own, {
      get: (from, key) => from[key] ?? (/^[A-Z0-9_]+$/.test(String(key)) ? key : (numbers.get(key) ?? numbers.set(key, () => ({})).get(key))),
      has: () => true,
    });
  };
  const flat = () =>
    new Proxy(
      {
        measureText: (text) => ({ width: 10 * text.length, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 }),
        getImageData: (x, y, width, height) => ({ width, height, data: new Uint8ClampedArray(4 * width * height).fill(255) }),
        createImageData: (width, height) => ({ width, height, data: new Uint8ClampedArray(4 * width * height) }),
        getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
      },
      { get: (from, key) => from[key] ?? (() => ({ addColorStop() {} })), set: () => true },
    );
  const canvas = () => {
    const contexts = new Map();
    return {
      ...{ width: 300, height: 150, style: {}, dataset: {} },
      ...{ addEventListener() {}, removeEventListener() {}, remove() {} },
      getContext(kind) {
        if (!contexts.has(kind)) contexts.set(kind, kind === "2d" ? flat() : context());
        return contexts.get(kind);
      },
    };
  };
  return { books, document: { createElement: canvas, fonts: { load: async () => [] } } };
}
