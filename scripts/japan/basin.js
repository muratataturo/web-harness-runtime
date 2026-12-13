import * as T from "three";
import { facadeMap } from "../neighborhood/surfaces.js";
import { heightSampler, trail } from "./promenade.js";
async function raw(str) {
  const gz = new Blob([Uint8Array.from(atob(str), (c) => c.charCodeAt(0))]);
  return new Response(
    gz.stream().pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
}
export async function basin(group, pack) {
  const h = heightSampler(new Int16Array(await raw(pack.dem)));
  const data = JSON.parse(new TextDecoder().decode(await raw(pack.base)));
  const route = trail(h);
  const img = new Image();
  img.src = pack.photo;
  await img.decode();
  const map = new T.Texture(img);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  map.needsUpdate = true;
  // Spatial index for grading the ground and clearing footprints along the walk.
  const cells = new Map();
  for (let s = 0; s <= route.end; s += 1.6) {
    const p = route.point(s);
    p.s = s;
    const a = p.x >> 5,
      b = p.z >> 5;
    for (let i = a - 1; i <= a + 1; i++)
      for (let j = b - 1; j <= b + 1; j++) {
        const k = i + 128 * j;
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(p);
      }
  }
  function nearest(x, z) {
    let q = 1e6,
      which;
    const list = cells.get((x >> 5) + 128 * (z >> 5));
    if (list)
      for (const p of list) {
        const d = (x - p.x) ** 2 + (z - p.z) ** 2;
        if (d < q) {
          q = d;
          which = p;
        }
      }
    return { d: Math.sqrt(q), p: which };
  }
  function grade(x, z) {
    const height = h(x, z);
    const { d, p } = nearest(x, z);
    if (!p) return height;
    if (Math.hypot(x - 794, z - 673) < 28) return Math.min(height, 118.4);
    const w = route.width(p.s);
    const r = T.MathUtils.smoothstep(d, w + 2, w + 11);
    return height * r + (1 - r) * Math.min(p.y - 0.32, height);
  }
  const land = new T.PlaneGeometry(1, 1, 511, 511),
    pos = land.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = (i % 512) * 4 + 2,
      z = Math.floor(i / 512) * 4 + 2;
    pos.setXYZ(i, x, grade(x, z) - 0.32, z);
  }
  land.computeVertexNormals();
  const earth = new T.Mesh(
    land,
    new T.MeshStandardMaterial({ map, roughness: 1, color: 0xb2b0ac }),
  );
  earth.receiveShadow = true;
  group.add(earth);
  let seed = 981;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Batch walls in one geometry per facade atlas cell, preserve irregular outlines.
  const bins = Array.from({ length: 5 }, () => ({
    vertices: [],
    uv: [],
    colors: [],
  }));
  const windowLight = { value: 0 };
  const roofs = [
    0x465260, 0x50505a, 0x785545, 0x867470, 0x677483, 0x4c5552, 0xa49d94,
  ];
  for (const [code, ...line] of data.blocks) {
    const ring = [];
    let cx = 0,
      cz = 0;
    for (let i = 0; i < line.length; i += 2) {
      const v = new T.Vector2(line[i], line[i + 1]);
      ring.push(v);
      cx += v.x;
      cz += v.y;
    }
    cx /= ring.length;
    cz /= ring.length;
    const area = Math.abs(T.ShapeUtils.area(ring));
    const { p, d } = nearest(cx, cz);
    const rad = Math.max(...ring.map((v) => Math.hypot(v.x - cx, v.y - cz)));
    if (
      area < 7 ||
      area > 23000 ||
      rad > 100 ||
      d < rad + 10 ||
      Math.hypot(cx - 587, cz - 1280) < rad + 36 ||
      Math.hypot(cx - 794, cz - 673) < rad + 40
    )
      continue;
    const bottom = h(cx, cz),
      storeys =
        code === 3102
          ? Math.min(8, 2 + Math.floor(Math.sqrt(area) / 6))
          : area < 39
            ? 1
            : 2;
    const top = bottom + storeys * 3.1;
    const tint = new T.Color(roofs[Math.floor(random() * roofs.length)]);
    const roof = bins[4];
    for (const tri of T.ShapeUtils.triangulateShape(ring, []))
      for (const k of tri) {
        const v = ring[k];
        roof.vertices.push(v.x, top, v.y);
        roof.colors.push(tint.r, tint.g, tint.b);
      }
    const bin = bins[Math.floor(random() * 4)];
    for (let j = 0; j < ring.length; j++) {
      const a = ring[j],
        b = ring[(j + 1) % ring.length],
        r = Math.max(1, Math.round(a.distanceTo(b) / 8));
      const base = Math.min(bottom - 2, h(a.x, a.y) - 1, h(b.x, b.y) - 1);
      bin.vertices.push(
        a.x,
        base,
        a.y,
        b.x,
        base,
        b.y,
        b.x,
        top,
        b.y,
        a.x,
        base,
        a.y,
        b.x,
        top,
        b.y,
        a.x,
        top,
        a.y,
      );
      const v = (top - base) / 8;
      bin.uv.push(0, 0, r, 0, r, v, 0, 0, r, v, 0, v);
    }
  }
  for (const [i, bin] of bins.entries()) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(bin.vertices, 3));
    if (i === 4)
      geo.setAttribute("color", new T.Float32BufferAttribute(bin.colors, 3));
    else geo.setAttribute("uv", new T.Float32BufferAttribute(bin.uv, 2));
    geo.computeVertexNormals();
    const mat =
      i === 4
        ? new T.MeshStandardMaterial({ vertexColors: true })
        : facadeMap("fronts", i).clone();
    mat.side = T.DoubleSide;
    if (i !== 4) {
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.late = windowLight;
        shader.vertexShader =
          "varying vec3 worldStreet;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nworldStreet=position;",
          );
        shader.fragmentShader =
          "uniform float late; varying vec3 worldStreet;\n" +
          shader.fragmentShader.replace(
            "#include <emissivemap_fragment>",
            `
 #include <emissivemap_fragment>
 vec2 slot=vec2(vMapUv.x*4.,vMapUv.y*3.);
 vec2 corner=abs(fract(slot)-.5);
 float room=step(max(corner.x*1.1,corner.y*1.35),.33);
 float occupied=fract(sin(dot(floor(slot)+floor(worldStreet.xz/9.),vec2(33.1,97.7)))*2127.8);
 totalEmissiveRadiance+=late*room*smoothstep(.55,.87,occupied)*vec3(1.95,.87,.25);
 `,
          );
      };
    }
    const mesh = new T.Mesh(geo, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  // Follow GSI railway and road geometry. Skip the curated arcades and pedestrian decks.
  const strips = [];
  for (const line of [...data.roads, ...data.rails.map((r) => [1.4, ...r])]) {
    const [w, ...v] = line;
    for (let i = 0; i + 3 < v.length; i += 2) {
      const x = v[i],
        z = v[i + 1],
        u = v[i + 2],
        y = v[i + 3],
        n = Math.hypot(u - x, y - z);
      if (!n || n > 80 || nearest((x + u) / 2, (y + z) / 2).d < n * 0.5 + 8)
        continue;
      const a = ((y - z) * w) / (2 * n),
        b = ((x - u) * w) / (2 * n);
      const count = Math.ceil(n / 3);
      const edge = (j, side) => {
        const X = x + ((u - x) * j) / count + a * side,
          Z = z + ((y - z) * j) / count + b * side;
        return [X, grade(X, Z) - 0.19, Z];
      };
      for (let j = 0; j < count; j++) {
        const A = edge(j, -1),
          B = edge(j, 1),
          C = edge(j + 1, 1),
          D = edge(j + 1, -1);
        strips.push(...A, ...B, ...C, ...A, ...C, ...D);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(strips, 3));
  group.add(
    new T.Mesh(
      geo,
      new T.MeshBasicMaterial({ side: T.DoubleSide, color: 0x414246 }),
    ),
  );
  // Channel with view dependent specular glints. Only water at sea level is visible.
  const sea = new T.Mesh(
    new T.PlaneGeometry(2048, 2048, 1, 1),
    new T.ShaderMaterial({
      uniforms: {
        photo: { value: map },
        time: { value: 0 },
        sunset: { value: 0 },
      },
      vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec3 p;uniform float time,sunset;uniform sampler2D photo;
 float hash(vec2 p){return fract(sin(dot(mod(p,1000.),vec2(31.12,41.26)))*4358.43);}
 float ripple(vec2 p){vec2 f=fract(p),j=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(j),hash(j+vec2(1.,0.)),f.x),mix(hash(j+vec2(0.,1.)),hash(j+1.),f.x),f.y);}
 void main(){
 vec3 eye=normalize(cameraPosition-p);
 vec2 st=p.xz*vec2(.098,.42)+vec2(time*.23,time*.6);
 float wave=ripple(st)*.65+ripple(st*2.43)*.35;
 vec3 n=normalize(vec3((wave-.5)*.31,1.,(ripple(st.yx)-.5)*.34));
 vec3 r=reflect(-eye,n);
 float shine=pow(max(0.,dot(r,normalize(vec3(.35,.22,1.)))),235.);
 vec3 ocean=mix(vec3(.018,.086,.124),vec3(.036,.18,.22),wave);
 ocean=mix(ocean,ocean*vec3(2.85,.88,.85),sunset);
 vec2 uv=p.xz/2048.;
 vec3 local=texture2D(photo,vec2(uv.x,1.-uv.y)).rgb;
 float boundary=smoothstep(0.,.15,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
 vec3 aft=vec3(1.,.66,.32)*sunset+vec3(.45,.65,.81)*(1.-sunset);
 vec3 water=mix(local*.6,ocean+vec3(1.,.67,.27)*shine*2.,boundary);
 gl_FragColor=vec4(mix(water,aft,.38*smoothstep(750.,2500.,distance(cameraPosition,p))),1.);}`,
    }),
  );
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(1024, 0.19, 1024);
  group.add(sea);
  return { route, h, nearest, sea, img, random, windowLight };
}
