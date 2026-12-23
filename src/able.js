/*
 * Whether a graphics card draws here. Where the processor has to do it, as in a virtual machine, on a runner of GitHub or with the
 * acceleration switched off, a picture of the hall takes a second: the photograph is the better show there, and nobody has to load
 * the rest. A browser says so itself with `failIfMajorPerformanceCaveat`, but not every one: Chrome with --enable-unsafe-swiftshader
 * gives such a context all the same, so the name of what draws is asked as well.
 */
const PROCESSOR = /swiftshader|llvmpipe|softpipe|software|basic render/i;

export function able() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  // Firefox says the name at once; the others have it in an extension.
  let name = String(gl.getParameter(gl.RENDERER));
  const more = /^webkit webgl$/i.test(name) && gl.getExtension("WEBGL_debug_renderer_info");
  if (more) name = String(gl.getParameter(more.UNMASKED_RENDERER_WEBGL));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !PROCESSOR.test(name);
}
