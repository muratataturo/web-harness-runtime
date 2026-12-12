import * as T from "three";
const textures = new Map();
export async function loadSurfaces() {
  const urls = JSON.parse(window.surfaceParts.join(""));
  window.surfaceParts = [];
  urls.fronts = window.cityArt[0];
  urls.trees = window.cityArt[1];
  urls.stores = window.shops;
  await Promise.all(
    Object.entries(urls).map(async ([key, url]) => {
      const image = new Image();
      image.src = url;
      await image.decode();
      const tex = new T.Texture(image);
      tex.wrapS = tex.wrapT = T.RepeatWrapping;
      if (!key.endsWith("nor_gl") && !key.endsWith("Rough"))
        tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      textures.set(key, tex);
    }),
  );
  const sky = textures.get("skysky"),
    city = textures.get("citysky");
  sky.mapping = city.mapping = T.EquirectangularReflectionMapping;
  return { sky, city };
}
// Scale maps in metres for instanced walls, paving and furniture of different sizes.
const config = {
  linen: [0.72, 1.88, 0.74, 0.17],
  wood: [1.42, 1.25, 0.65, 0.26],
  floor: [2.9, 1.8, 0.51, 0.4],
  cement: [2.5, 1.82, 0.91, 0.58],
  plaster: [2, 0.84, 1, 0.04],
  brick: [2.1, 1.5, 0.92, 0.91],
  tile: [2.05, 3.35, 0.78, 0.53],
  road: [3.4, 1.46, 0.95, 0.74],
};
export function surface(kind, tint = "#ffffff") {
  const [size, boost, rough, bump] = config[kind];
  const name = { wood: "oak", floor: "plank", tile: "paving" }[kind] || kind;
  const mat = new T.MeshStandardMaterial({
    color: new T.Color(tint).multiplyScalar(boost),
    map: textures.get(name + "Diffuse"),
    normalMap: textures.get(name + "nor_gl"),
    normalScale: new T.Vector2(bump, bump),
    roughnessMap: textures.get(name + "Rough"),
    roughness: rough,
  });
  mat.customProgramCacheKey = () => kind;
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace(
      "#include <uv_vertex>",
      `
 #include <uv_vertex>
 #ifdef USE_INSTANCING
 vec3 meters=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 side=abs(normal);
 vec2 measure=side.y>.7?meters.xz:side.x>.7?meters.zy:meters.xy;
 vec2 atlasUv=uv*measure/${size.toFixed(3)};
 vMapUv=vNormalMapUv=vRoughnessMapUv=atlasUv;
 #endif`,
    );
    const tintCorrection =
      name === "linen"
        ? "vec3(1.25,1.,.74)"
        : name === "plaster"
          ? "vec3(1.,1.08,1.24)"
          : "vec3(1.)";
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
 #include <map_fragment>
 diffuseColor.rgb*=${tintCorrection};
 ${name === "plaster" ? "diffuseColor.rgb=mix(diffuse, diffuseColor.rgb,.13);" : ""}`,
    );
  };
  return mat;
}
export function glazing(tone = "#87a9bf", opacity = 1) {
  const m = new T.MeshStandardMaterial({
    color: tone,
    metalness: 0.72,
    roughness: 0.09,
    envMapIntensity: 1.1,
    opacity,
    transparent: opacity < 1,
    depthWrite: opacity === 1,
  });
  return m;
}
// The diffuse cloth surface and its folds remain in the 3D scene at every viewing angle.
function fabric(group, cols, rows, color, position) {
  const geometry = new T.PlaneGeometry(1, 1, cols, rows),
    verts = geometry.attributes.position;
  for (let j = 0; j <= rows; j++)
    for (let i = 0; i <= cols; i++) {
      const u = i / cols,
        v = j / rows;
      verts.setXYZ(j * (cols + 1) + i, ...position(u, v));
    }
  geometry.computeVertexNormals();
  const mat = surface("linen", color);
  mat.side = T.DoubleSide;
  const mesh = new T.Mesh(geometry, mat);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
}
export function curtains(group, half, shade) {
  for (const s of [-1, 1]) {
    fabric(group, 112, 26, shade, (u, v) => {
      const r = Math.sin(u * 46 + Math.sin(u * 17) * 0.31 + v * 0.51);
      return [
        s * (half - 0.068 - u * (0.47 + 0.13 * v)),
        2.41 - 2.39 * v + 0.025 * Math.sin(u * 15) * v,
        0.24 + 0.078 * r + 0.024 * Math.sin(u * 92 + v) + v * 0.035,
      ];
    });
  }
}
export function bedding(group, width, length, accent) {
  const W = width / 2;
  function folds(u, v) {
    const x = (u - 0.5) * (width + 0.25),
      z = v * (length - 0.25) - length / 2 - 0.09;
    const drop =
      Math.max(0, Math.abs(x) - W + 0.01) * 1.84 +
      Math.max(0, -z - length / 2 + 0.01) * 1.59;
    const wave =
      Math.sin(19 * x + v * 6) * 0.009 +
      Math.cos(5 * x - 8 * v) * 0.016 +
      Math.sin(15 * x + v * 21) * 0.005 +
      0.013 *
        Math.sin(61 * v + 4 * Math.sin(x * 20)) *
        Math.pow(Math.abs(x) / W, 3) +
      0.004 * Math.sin(x * 49 + v * 36);
    return [
      T.MathUtils.clamp(x, -W - 0.038, W + 0.038) +
        Math.sin(z * 30) * drop * 0.042,
      0.63 + wave - drop + 0.047 * Math.exp(-Math.pow((v - 0.93) * 47, 2)),
      Math.max(z, -length / 2 - 0.049),
    ];
  }
  fabric(group, 92, 95, "#fff8e7", folds);
  fabric(group, 88, 32, accent, (u, v) => {
    const [x, y, z] = folds(u, 0.12 + v * 0.28);
    return [
      x * 1.014,
      y + 0.019 + 0.004 * Math.cos(u * 34),
      z + 0.013 * Math.cos(u * 6),
    ];
  });
  for (const end of [0.15, 0.36])
    fabric(group, 76, 3, "#dbc3a0", (u, v) => {
      const [x, y, z] = folds(u, end + v * 0.006);
      return [x * 1.018, y + 0.036, z + 0.013 * Math.cos(u * 6)];
    });
  for (let i = 0; i < (width > 1.23 ? 2 : 1); i++) {
    const center = width > 1.23 ? (i - 0.5) * width * 0.47 : 0;
    const pillow = new T.Group();
    pillow.position.set(center, 0.69, 0.672);
    pillow.rotation.x = -0.26;
    pillow.rotation.y = i ? 0.09 : -0.045;
    for (const s of [-1, 1])
      fabric(pillow, 48, 24, "#fff9ea", (u, v) => {
        const t = u * 2 - 1,
          q = v * 2 - 1,
          loft = Math.pow(Math.max(0, 1 - t * t) * (1 - q * q), 0.53);
        return [
          t * 0.308,
          s * loft * (0.122 + 0.011 * Math.sin(v * 47 + u * 31) * (1 - loft)),
          q * 0.206,
        ];
      });
    group.add(pillow);
  }
}
const library = new Map();
export function facadeMap(kind, cell, nx = 1, ny = 1) {
  const key = [kind, cell, nx, ny].join("/");
  if (library.has(key)) return library.get(key);
  const src = textures.get(kind).image,
    c = document.createElement("canvas");
  const w = src.width / 2,
    h = src.height / (kind === "stores" ? 4 : 2);
  c.width = w - 4;
  c.height = h - 4;
  c.getContext("2d").drawImage(
    src,
    (cell % 2) * w + 2,
    Math.floor(cell / 2) * h + 2,
    w - 4,
    h - 4,
    0,
    0,
    w - 4,
    h - 4,
  );
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.anisotropy = 4;
  map.repeat.set(nx, ny);
  const foliage = kind === "trees";
  const mat = new T.MeshStandardMaterial({
    map,
    roughness: 0.83,
    side: foliage ? T.DoubleSide : T.FrontSide,
    alphaTest: foliage ? 0.34 : 0,
    emissiveMap: map,
    emissiveIntensity: foliage ? 0.28 : kind === "stores" ? 0.9 : 0.14,
    emissive: 0xffffff,
  });
  library.set(key, mat);
  return mat;
}
export function tree(g, x, y, z, h, i) {
  const mat = facadeMap("trees", i % 2);
  for (let index = 0; index < 3; index++) {
    const geo = new T.PlaneGeometry(h * 0.93, h);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y + h * 0.498, z);
    mesh.rotation.y = (index * Math.PI) / 3 + 0.073 * i;
    mesh.receiveShadow = mesh.castShadow = true;
    g.add(mesh);
  }
}
export function streetscape(g, a, width, baseline, z, count = 5) {
  const { box, rand } = a;
  for (let side of [-1, 1]) {
    let u = width / 2 + 0.38;
    for (let j = 0; j < count; j++) {
      const nx = 1 + Math.floor(rand() * 1.95),
        ny = 1 + Math.floor(rand() * 3);
      const bw = nx * (7.1 + rand() * 2),
        h = ny * (8 + rand() * 2.5);
      const x = side * (u + bw / 2),
        front = z - rand() * 2.2;
      const panel = facadeMap("fronts", (j + (side > 0 ? 1 : 3)) % 4, nx, ny);
      box(g, panel, x, baseline + 3.24 + h / 2, front - 6, bw, h, 12);
      box(
        g,
        "#a39d91",
        x,
        baseline + 3.2 + h,
        front - 6,
        bw + 0.14,
        0.22,
        12.22,
      );
      box(
        g,
        "#aba59e",
        x + 0.64,
        baseline + 3.88 + h,
        front - 5,
        2.54,
        1.16,
        3.14,
      );
      box(
        g,
        facadeMap("stores", (j * 3 + (side > 0 ? 1 : 0)) % 8, nx),
        x,
        baseline + 1.6,
        front - 4,
        bw,
        3.24,
        8.1,
      );
      box(
        g,
        "#64564b",
        x,
        baseline + 3.13,
        front + 0.22,
        bw + 0.06,
        0.15,
        0.61,
      );
      for (let k = 0; k <= nx; k++)
        box(
          g,
          "#53473e",
          x - bw * 0.5 + (k * bw) / nx,
          baseline + 1.6,
          front + 0.07,
          0.17,
          3.15,
          0.23,
        );
      if (j % 2 === 0)
        tree(g, x, baseline, front + 2.87, 5 + rand() * 2.8, j / 2);
      u += bw + 0.12 + rand() * 0.58;
    }
  }
}
