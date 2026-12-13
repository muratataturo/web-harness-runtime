import * as T from "three";
// GSI north-up imagery and DEM share the same Mercator extent.
// Orient the nearest hilltop towards -Z and add clearance for the model deck.
export async function relief({ u, v, h, bearing, scale, dem, photo, detail }) {
  const gz = new Blob([Uint8Array.from(atob(dem), (ch) => ch.charCodeAt(0))]);
  const samples = new Int16Array(
    await new Response(
      gz.stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  if (samples.length !== 512 ** 2) throw Error("標高タイルを確認");
  const image = new Image();
  image.src = photo;
  await image.decode();
  const map = new T.Texture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;
  const geom = new T.PlaneGeometry(1, 1, 511, 511);
  const pos = geom.attributes.position;
  for (let i = 0; i < samples.length; i++) {
    const x = ((i % 512) + 0.5 - u) * scale,
      z = (Math.floor(i / 512) + 0.5 - v) * scale;
    pos.setXYZ(i, x, samples[i] / 10 - h - 10, z);
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  const mesh = new T.Mesh(
    geom,
    new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
  );
  const patch = new T.Texture();
  const image2 = new Image();
  image2.src = detail.photo;
  await image2.decode();
  patch.image = image2;
  patch.colorSpace = T.SRGBColorSpace;
  patch.anisotropy = 8;
  patch.needsUpdate = true;
  mesh.material.onBeforeCompile = (shader) => {
    shader.uniforms.patchMap = { value: patch };
    shader.uniforms.origin = { value: new T.Vector2(detail.x, detail.y) };
    shader.fragmentShader =
      `uniform sampler2D patchMap;uniform vec2 origin;\n` +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
    #include <map_fragment>
    vec2 st=(vec2(vMapUv.x,1.-vMapUv.y)-origin)*4.;
    vec2 border=min(st,1.-st);
    float blend=smoothstep(.0,.045,min(border.x,border.y));
    vec4 nearTown=texture2D(patchMap,vec2(st.x,1.-st.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,nearTown.rgb,blend*nearTown.a);
   `,
      );
  };
  mesh.material.addEventListener("dispose", () => patch.dispose());
  mesh.rotation.y = (bearing * Math.PI) / 180;
  return mesh;
}
