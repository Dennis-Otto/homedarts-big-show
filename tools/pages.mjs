/* A page of tools/sheet.mjs as pictures of so many rows each, for somebody who only wants to look: node tools/pages.mjs after 8 */
import { join, resolve } from "node:path";
import { studio } from "./studio.mjs";

const [name = "after", rows = "8", width = "1900"] = process.argv.slice(2);
const { page, base, close } = await studio(null, { width: Number(width), height: 900, url: "/tools/pages.html" });
await page.goto(`${base}/try/${name}.html`);
await page.waitForLoadState("networkidle");
const count = await page.evaluate((many) => {
  const list = [...document.querySelectorAll("section")];
  for (let n = 0; n * many < list.length; n += 1) {
    const box = document.body.appendChild(document.createElement("div"));
    box.className = "page";
    box.style.cssText = "width:max-content;padding:10px;background:#111";
    box.append(...list.slice(n * many, (n + 1) * many));
  }
  return document.querySelectorAll(".page").length;
}, Number(rows));
for (let n = 0; n < count; n += 1) {
  const path = join(resolve(import.meta.dirname, ".."), "try", `${name}-${n + 1}.jpg`);
  await page.locator(".page").nth(n).screenshot({ path, type: "jpeg", quality: 86 });
  console.log(path);
}
await close();
