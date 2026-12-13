// Bundle the static guide and its scenes for a browser with no local server.
import {
  mkdirSync,
  readFileSync as read,
  readdirSync,
  writeFileSync as write,
} from "node:fs";
import { dirname, resolve } from "node:path";
const root = "docs/neighborhood/";
const text = (file) => read(file, "utf8");
const script = (js) =>
  "<script>" + js.replace(/<\/script/gi, "<\\/script") + "</script>";
const media = {};
function image(file) {
  const mime = file.endsWith(".webp") ? "webp" : "jpeg";
  media[file] =
    "data:image/" + mime + ";base64," + read(root + file).toString("base64");
}
for (const file of readdirSync(root + "views").filter((x) =>
  /^[A-Z0-9]+\.jpg$/.test(x),
))
  image("views/" + file);
for (const id of ["port", "senso"]) image(id + "/map.webp");
for (const file of [
  "yokohama/wheel",
  "yokohama/sky",
  "yokohama/pier",
  "asakusa/gate",
  "asakusa/hall",
  "asakusa/street",
])
  image("../journeys/" + file + ".jpg");
function inline(file, prelude) {
  const path = root + file;
  const get = (name) => text(resolve(dirname(path), name));
  return text(path)
    .replace(
      /<link rel="stylesheet" href="([^"]+)".*?>/g,
      (_, src) => "<style>" + get(src) + "</style>",
    )
    .replace(/<script src="([^"]+)"><\/script>/g, (_, src) => script(get(src)))
    .replace("<body>", () => "<body>" + script(prelude));
}
const views = {};
for (const file of ["port/Walk.html", "senso/Walk.html", "Visit.html"]) {
  views[file] = inline(file, "window.viewRoute=/*ROUTE*/null;");
}
const result = inline(
  "index.html",
  "window.embeddedMedia=" +
    JSON.stringify(media) +
    ";window.embeddedViews=" +
    JSON.stringify(views) +
    ";",
)
  .replace("../journeys/index.html", "#hero")
  .replace("../japan/index.html", "Japan.html");
mkdirSync(".runtime", { recursive: true });
write(".runtime/Neighborhood.html", result);
console.log(".runtime/Neighborhood.html", Buffer.byteLength(result), "bytes");
