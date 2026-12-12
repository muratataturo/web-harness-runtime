import * as T from "three";
import { rng } from "../world/atlas.js";
const [facadeURL, treeURL] = window.cityArt;
import { inhabitants } from "../world/life.js";
import { landmarks } from "./landmarks.js";

async function texture(src, flip = true) {
  const t = await new T.TextureLoader().loadAsync(src);
  t.colorSpace = T.SRGBColorSpace;
  t.flipY = flip;
  t.anisotropy = 4;
  return t;
}
function surface(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext("2d", { willReadFrequently: true });
}
async function unpack(part) {
  const stream = new Blob([
    Uint8Array.from(atob(part.mesh), (c) => c.charCodeAt(0)),
  ]).stream();
  const bytes = await new Response(
    stream.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const source = new Int16Array(bytes),
    stride = part.photo ? 5 : 3,
    n = source.length / stride;
  const geo = new T.BufferGeometry(),
    pos = new Float32Array(n * 3),
    uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const k = i * stride;
    for (let j = 0; j < 3; j++) pos[i * 3 + j] = source[k + j] / 32;
    if (part.photo) {
      uv[i * 2] = (source[k + 3] & 65535) / 65535;
      uv[i * 2 + 1] = (source[k + 4] & 65535) / 65535;
    }
  }
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  if (part.photo) geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  return geo;
}
// Use the captured elevations where present. Tile material samples only on
// vertical faces missing UVs. Each facade uses a consistent world-space grid.
function infill(atlas, shops, enabled, night, ortho, w, h, park) {
  const m = new T.MeshLambertMaterial({ side: T.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      atlas: { value: atlas },
      shops: { value: shops },
      enabled,
      night,
      ortho: { value: ortho },
      bounds: { value: new T.Vector2(w, h) },
      park: { value: +park },
    });
    s.vertexShader =
      "varying vec3 point,face;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 point=position;face=normal;`,
      );
    s.fragmentShader =
      "uniform sampler2D atlas,shops,ortho;uniform vec2 bounds;uniform float park;uniform float enabled,night;varying vec3 point,face;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
 float vert=1.-smoothstep(.25,.68,abs(face.y));
 vec3 col=mix(vec3(.29,.315,.34),vec3(.67,.68,.69),vert);
 if(vert<.5&&point.y>1.) col=texture2D(ortho,.5+point.xz*vec2(1.,-1.)/bounds).rgb*1.12;
 if(enabled>.5&&vert>.0){
 vec2 dir=normalize(face.xz);
 vec2 st=vec2(dot(point.xz,vec2(-dir.y,dir.x)),point.y)/vec2(11.,10.);
 float k=floor(mod(dot(point.xz,dir)*.391,4.));
 vec2 origin=vec2(mod(k,2.),floor(k*.5))*.5;
 vec2 coord=origin+.003+fract(st)*.494;
 vec3 windows=textureGrad(atlas,coord,dFdx(st)*.494,dFdy(st)*.494).rgb;
 if(park>.5&&point.z< -304.&&point.z> -380.&&point.x> -232.&&point.x< -79.){
 vec2 panel=fract(st*vec2(7.,2.2));
 float rim=step(.08,panel.x)*step(.055,panel.y);
 float glazing=step(.49,panel.y)*step(.06,fract(point.y*.07));
 windows=mix(vec3(.14,.18,.22),mix(vec3(.57,.615,.66),vec3(.11,.18,.23),glazing),rim);
 if(point.x> -179.){
 if(length(point.xz-vec2(-114.,-358.))<19.65)discard;
 vec2 joint=step(vec2(.049,.04),fract(st*vec2(6.,2.7)));
 windows=mix(vec3(.17,.21,.24),mix(vec3(.043,.076,.081),vec3(.158,.296,.35),point.y/42.),joint.x*joint.y);
 if(point.x> -97.||point.x< -174.)windows=vec3(.39,.455,.46)*(.69+.31*joint.x);
 }
 }
 float path=point.x<109.?354.+.19753*(point.x-28.):370.+.13187*(point.x-109.);
 if(park>.5&&point.x>28.&&point.x<291.&&abs(point.z-path)<11.&&point.y<3.36&&abs(face.z)>.6){
 vec2 shelf=vec2(point.x/6.,point.y/3.36);
 float idx=mod(floor(shelf.x)*3.+step(0.,point.z-path)*5.,8.);
 vec2 cell=vec2(mod(idx,2.)*.5,floor(idx*.5)*.25);
 windows=textureGrad(shops,cell+.005+fract(shelf)*vec2(.49,.24),dFdx(shelf)*vec2(.49,.24),dFdy(shelf)*vec2(.49,.24)).rgb;
 windows*=2.+night*3.;
 }
 col=mix(col,windows*1.16,vert);
 float lamp=step(.73,fract(sin(dot(floor(st*3.),vec2(12.99,78.23)))*43758.54));
 col+=vec3(3.,1.46,.52)*lamp*night*(1.-smoothstep(.085,.167,windows.r))*vert;
 }
 diffuseColor.rgb=col*(.68+.32*smoothstep(.0,5.,point.y));
 `,
      );
  };
  return m;
}
function terrain(ground, roads, water, w, h, key) {
  const m = new T.MeshLambertMaterial({ map: ground, alphaTest: 0.5 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      roads: { value: roads },
      water: { value: water },
    });
    s.fragmentShader =
      "uniform sampler2D roads,water;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
 #include <map_fragment>
 if(texture2D(water,vMapUv).a>.5)discard;
 vec2 ft=vMapUv*vec2(${w}.,${h}.);
 float road=texture2D(roads,vMapUv).a;
 float nearGround=1.-smoothstep(16.,120.,length(vViewPosition));
 vec2 g=abs(fract(ft*1.42)-.5)/max(fwidth(ft*1.42),vec2(.002));
 float tile=1.-min(min(g.x,g.y),1.);
 float grain=fract(52.982*fract(dot(floor(ft*61.),vec2(.06711,.005837))))-.5;
 vec3 col=diffuseColor.rgb;
 float foliage=smoothstep(.0,.06,col.g-col.r);
 vec3 pave=mix(vec3(.36,.337,.30)*(1.-.16*tile),vec3(.15,.18,.203),road);
 pave=mix(pave,vec3(.16,.28,.091),foliage);
 pave*=1.+grain*(.45-.42*smoothstep(5.,30.,length(vViewPosition)));
 vec2 pt=vec2(ft.x-${w / 2}.,${h / 2}.-ft.y);
 float path=pt.x<109.?354.+.19753*(pt.x-28.):370.+.13187*(pt.x-109.);
 if(pt.x>28.&&pt.x<291.&&abs(pt.y-path)<4.5){
 float segment=abs(pt.y-path);
 float warm=exp(-.26*pow(segment-3.,2.)-.28*pow(mod(pt.x-1.,6.)-3.,2.));
 pave=mix(vec3(.43,.35,.29),vec3(.23,.22,.205),step(.82,fract(segment*.71)));
 pave*=1.-.27*tile;
 pave+=vec3(.88,.42,.12)*warm;
 }
${
  key === "asakusa"
    ? ` float offset=abs(pt.x+pt.y*.074-3.6);
 if(offset<(pt.y< -75.?18.:pt.y>149.?15.:6.)&&pt.y<193.&&pt.y> -229.){
 vec2 paving=vec2(pt.x+pt.y*.074,pt.y-pt.x*.074)*vec2(1.42,1.95);
 vec2 line=abs(fract(paving)-.5)/max(fwidth(paving),vec2(.001));
 float groove=1.-min(min(line.x,line.y),1.);
 float band=smoothstep(1.88,1.91,offset)*(1.-smoothstep(2.46,2.5,offset));
 pave=vec3(.41,.385,.36)*(.97-.34*groove-.27*band+grain*.14);
 col=mix(col,pave,.72);
 }
`
    : ""
}
 diffuseColor.rgb=mix(col*1.24,pave,nearGround*.92);
 `,
      );
  };
  return m;
}
function grove(root, atlas, trees) {
  const geo = new T.PlaneGeometry(1, 1);
  geo.translate(0, 0.5, 0);
  const mat = new T.MeshLambertMaterial({
    map: atlas,
    side: T.DoubleSide,
    alphaTest: 0.48,
  });
  const types = new Float32Array(trees.length * 3);
  geo.setAttribute("cell", new T.InstancedBufferAttribute(types, 1));
  const mesh = new T.InstancedMesh(geo, mat, types.length);
  const obj = new T.Object3D();
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "attribute float cell;\n" +
      s.vertexShader.replace(
        "#include <uv_vertex>",
        `#include <uv_vertex>
 vMapUv=(vec2(mod(cell,2.),floor(cell*.5))+.01+uv*.98)*.5;`,
      );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 outgoingLight+=.18*diffuseColor.rgb;
 #include <opaque_fragment>`,
    );
  };
  // A matching alpha cutout for shadow maps.
  const depth = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    map: atlas,
    alphaTest: 0.48,
    side: T.DoubleSide,
  });
  depth.onBeforeCompile = (s) => {
    const f = s.fragmentShader;
    mat.onBeforeCompile(s);
    s.fragmentShader = f;
  };
  mesh.customDepthMaterial = depth;
  trees.forEach(([x, z, height, type], i) => {
    obj.position.set(x, -0.09, z);
    obj.scale.set(height * 0.96, height, height);
    for (let j = 0; j < 3; j++) {
      obj.rotation.y = i * 2.39 + (j * Math.PI) / 3;
      obj.updateMatrix();
      mesh.setMatrixAt(i * 3 + j, obj.matrix);
      types[i * 3 + j] = type;
    }
  });
  mesh.castShadow = true;
  root.add(mesh);
}
export async function district(scene, key, area, raw) {
  const { halfX: X, halfZ: Z } = area,
    w = X * 2,
    h = Z * 2;
  const root = new T.Group(),
    extra = new T.Group();
  root.position.y = 1;
  root.add(extra);
  const [ground, roads, atlas, leaves, shops] = await Promise.all(
    [
      "data:image/webp;base64," + raw.ground,
      "data:image/png;base64," + raw.street,
      facadeURL,
      treeURL,
      window.shops,
    ].map((src) => texture(src)),
  );
  const enabled = { value: 1 },
    night = { value: 0 },
    plain = infill(atlas, shops, enabled, night, ground, w, h, key === "sakae");
  const raster = surface(w, h);
  raster.translate(X, Z);
  const walls = [];
  let roof, arcadeFootprint;
  for (const part of raw.data) {
    const geo = await unpack(part);
    const m = part.photo
      ? new T.MeshLambertMaterial({
          map: await texture("data:image/webp;base64," + part.photo, false),
          side: T.DoubleSide,
        })
      : plain;
    const mesh = new T.Mesh(geo, m);
    mesh.receiveShadow = mesh.castShadow = true;
    root.add(mesh);
    if (part.arcade) roof = mesh;
    else walls.push(mesh);
    const mask = part.arcade ? surface(w, h) : raster;
    if (part.arcade) mask.translate(X, Z);
    const a = geo.attributes.position.array;
    // Project each triangle with consistent winding to avoid cancellation.
    mask.beginPath();
    for (let i = 0; i < a.length; i += 9) {
      const x = a[i],
        z = a[i + 2],
        u = a[i + 3],
        v = a[i + 5],
        r = a[i + 6],
        s = a[i + 8];
      if ((u - x) * (s - z) - (v - z) * (r - x) <= 0) continue;
      mask.moveTo(x, z);
      mask.lineTo(u, v);
      mask.lineTo(r, s);
      mask.closePath();
    }
    mask.fill();
    mask.stroke();
    if (part.arcade) arcadeFootprint = mask.getImageData(0, 0, w, h).data;
  }
  const pixels = (ctx) => ctx.getImageData(0, 0, w, h).data;
  const footprint = pixels(raster);
  const wet = surface(w, h);
  wet.translate(X, Z);
  if (key === "lake") {
    // Trace the shoreline and breakwaters against the GSI photo, in local metres.
    wet.fillRect(-X, -Z, w, h);
    wet.globalCompositeOperation = "destination-out";
    for (const points of [
      [
        [-490, -336],
        [-249, -287],
        [-261, -245],
        [-257, -214],
        [-225, -229],
        [-161, -181],
        [-141, -119],
        [-120, -123],
        [-106, -142],
        [-6, -67],
        [83, -16],
        [73, 10],
        [106, -6],
        [206, 46],
        [220, 96],
        [264, 82],
        [308, 33],
        [350, -38],
        [490, 22],
        [490, -336],
        [235, -336],
        [201, -225],
        [130, -252],
        [167, -336],
      ],
      [
        [-490, 276],
        [-310, 244],
        [-248, 313],
        [-155, 303],
        [-132, 336],
        [-490, 336],
      ],
      [
        [-53, 151],
        [-21, 184],
        [-33, 248],
        [-8, 273],
        [13, 252],
        [10, 191],
        [-22, 150],
      ],
      [
        [490, 102],
        [401, 156],
        [369, 236],
        [391, 336],
        [490, 336],
      ],
      [
        [300, 18],
        [310, 13],
        [425, 142],
        [417, 150],
      ],
      [
        [-2, -72],
        [2, -69],
        [-15, -48],
        [6, -36],
        [5, -33],
        [-37, -59],
        [-36, -62],
        [-18, -51],
      ],
    ]) {
      wet.beginPath();
      for (const pair of points) wet.lineTo(...pair);
      wet.fill();
    }
  }
  area.water?.(wet);
  const coast = pixels(wet);
  const flooded = new T.CanvasTexture(wet.canvas);
  const plane = new T.Mesh(
    new T.PlaneGeometry(w, h),
    terrain(ground, roads, flooded, w, h, key),
  );
  plane.rotation.x = -Math.PI / 2;
  plane.receiveShadow = true;
  root.add(plane);
  raster.resetTransform();
  raster.clearRect(0, 0, w, h);
  raster.drawImage(roads.image, 0, 0, w, h);
  const routes = pixels(raster);
  raster.drawImage(ground.image, 0, 0, w, h);
  const photo = pixels(raster);
  const cell = (x, z) => 4 * (Math.floor(x + X) + w * Math.floor(z + Z));
  function clear(x, z) {
    if (key === "asakusa") {
      if (z > 147 && z < 169 && Math.abs(x + 0.071 * z - 3.1) < 1.32)
        return true;
      if (enabled.value && z < -204 && z > -219 && Math.abs(x - 22) < 18)
        return false;
    }
    const i = cell(x, z) + 3;
    if (
      enabled.value &&
      key === "sakae" &&
      x > -185 &&
      x < -140 &&
      z > -288 &&
      z < -278
    )
      return false;
    return (
      Math.abs(x) < X - 3 &&
      Math.abs(z) < Z - 3 &&
      (enabled.value || !arcadeFootprint || arcadeFootprint[i] < 50) &&
      footprint[i] < 50 &&
      coast[i] < 65
    );
  }
  const trees = [],
    random = rng(375);
  for (let z = -Z; z < Z; z += 5)
    for (let x = -X; x < X; x += 5) {
      const u = x + random() * 4,
        v = z + random() * 4,
        i = cell(u, v);
      if (
        (key === "east" && Math.hypot(u + 103, v + 36) < 22) ||
        (key === "lake" && v > u * 0.54 - 116) ||
        (key === "sakae" && u < -85 && u > -208 && v < -200 && v > -337)
      )
        continue;
      if (
        clear(u, v) &&
        !routes[i + 3] &&
        (!area.tree || area.tree(u, v)) &&
        photo[i + 1] > photo[i] + 7 &&
        photo[i + 1] > photo[i + 2] + 5 &&
        photo[i + 1] < 139
      ) {
        trees.push([
          u,
          v,
          6 + random() * 8,
          random() < 0.085
            ? Math.floor(random() * 2)
            : 2 + Math.floor(random() * 2),
        ]);
      }
    }
  grove(extra, leaves, trees);
  let tick = area.decorate?.(extra, night) ?? landmarks(extra, key);
  if (key === "sakae") {
    // Place two clusters of visitors along the arcade and in the park.
    for (const [x, z, yaw] of [
      [161, 377, 1.44],
      [-191, -267, 0.4],
    ]) {
      const group = new T.Group();
      const animate = inhabitants(group);
      group.rotation.y = yaw;
      group.position
        .set(x, -6.07, z)
        .sub(
          new T.Vector3(-63, 0, 53).applyAxisAngle(new T.Vector3(0, 1, 0), yaw),
        );
      extra.add(group);
      const prior = tick,
        local = new T.Vector3();
      tick = (t, p) => {
        prior(t, p);
        animate(t, group.worldToLocal(local.copy(p)));
      };
    }
  }
  const canopy = new T.MeshLambertMaterial({
    color: 0x94a4ad,
    emissive: 0x22282c,
    side: T.DoubleSide,
  });
  // Keep aerial detail from the orthophoto above the light-diffusing roof.
  canopy.onBeforeCompile = (s) => {
    s.uniforms.roofs = { value: ground };
    s.vertexShader =
      "varying vec3 roof;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n roof=position;",
      );
    s.fragmentShader =
      "varying vec3 roof;uniform sampler2D roofs;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   if(roof.y>4.)outgoingLight=texture2D(roofs,.5+roof.xz/vec2(${w}.,-${h}.)).rgb;
   else outgoingLight+=vec3(.155,.151,.16);
   #include <opaque_fragment>`,
      );
  };
  scene.add(root);
  return {
    ground,
    clear,
    walls,
    night,
    tick,
    show(val) {
      enabled.value = +val;
      extra.visible = val;
      if (roof) {
        roof.scale.y = val ? 0.23 : 1;
        roof.position.y = val ? 7.25 : 0;
        roof.material = val ? canopy : plain;
      }
    },
    dispose() {
      scene.remove(root);
      const mats = new Set([plain, canopy]);
      root.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          mats.add(o.material);
          o.customDepthMaterial?.dispose();
          o.dispose?.();
        }
      });
      for (const m of mats) {
        m.map?.dispose();
        m.dispose();
      }
      for (const tex of [roads, flooded, atlas, shops]) tex.dispose();
    },
  };
}
