import * as T from "three";

// A separate view of the storefronts reflected about the local plane of the street.
// Only the paving samples this view. Keep it out of the reflection draw list.
export function pavement(renderer, scene, cam) {
  const target = new T.WebGLRenderTarget(768, 432, {
    type: renderer.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
  });
  const view = new T.PerspectiveCamera();
  view.layers.set(5);
  const focus = new T.Vector3(),
    plane = new T.Plane(),
    clip = new T.Vector4(),
    q = new T.Vector4();
  const state = {
    wetImage: { value: target.texture },
    wetProjection: { value: new T.Matrix4() },
    wetness: { value: 0 },
  };
  let last = -Infinity;
  function coat(m) {
    if (m.userData.pavement) return;
    m.userData.pavement = true;
    const onCompile = m.onBeforeCompile,
      key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + "-wet";
    m.onBeforeCompile = (shader, ctx) => {
      onCompile.call(m, shader, ctx);
      Object.assign(shader.uniforms, state);
      shader.vertexShader =
        "varying vec3 wetPosition;\n" +
        shader.vertexShader.replace(
          "#include <project_vertex>",
          `
       #include <project_vertex>
       vec4 wp=vec4(transformed,1.);
       #ifdef USE_INSTANCING
        wp=instanceMatrix*wp;
       #endif
       wetPosition=(modelMatrix*wp).xyz;`,
        );
      shader.fragmentShader =
        `
        uniform sampler2D wetImage;
        uniform mat4 wetProjection;
        uniform float wetness;
        varying vec3 wetPosition;
        float speckle(vec2 p){
          vec3 a=fract(p.xyx*.1031);
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        float grain(vec2 p){
          vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
          return mix(mix(speckle(i),speckle(i+vec2(1.,0.)),u.x),mix(speckle(i+vec2(0.,1.)),speckle(i+1.),u.x),u.y);
        }
        ` +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
         vec4 mirror=wetProjection*vec4(wetPosition,1.);
         vec2 at=.5+.5*mirror.xy/max(.01,mirror.w);
         vec3 eye=cameraPosition-wetPosition;
         vec3 wn=inverseTransformDirection(normal,viewMatrix);
         float strength=wetness*smoothstep(.68,.94,wn.y)*(1.-smoothstep(23.,47.,length(eye)));
         if(strength>.001){
           vec2 uv=wetPosition.xz;
           vec2 nm=texture2D(normalMap,vNormalMapUv).xy-.5;
           float level=grain(uv*.62)*.47+grain(uv*1.76)*.23+grain(uv*7.91)*.2+grain(uv*31.)*.1;
           float water=smoothstep(.35,.65,level);
           float seam=1.-smoothstep(.016,.18,dot(nm,nm));
           float gloss=mix(.22,.97,water)*seam;
           vec2 warp=vec2(grain(uv*61.),grain(uv*84.))-.5;
           at+=(warp*.009+nm*.056+vec2(grain(uv*4.2)-.5)*.008)*(1.25-.75*gloss);
           float edge=smoothstep(0.,.061,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
           vec2 dx=vec2(.0017,.0121)*(1.24-gloss);
           vec3 sampleColor=texture2D(wetImage,at).rgb*.36;
           sampleColor+=(texture2D(wetImage,at+dx).rgb+texture2D(wetImage,at-dx).rgb)*.21;
           sampleColor+=(texture2D(wetImage,at+2.4*dx).rgb+texture2D(wetImage,at-2.4*dx).rgb)*.11;
           float fresnel=pow(1.-clamp(dot(wn,normalize(eye)),0.,1.),3.);
           outgoingLight*=1.-strength*(.24+.42*gloss);
           outgoingLight+=min(vec3(3.),sampleColor)*strength*(.068+.35*gloss)*edge*(.42+fresnel);
         }
         #include <opaque_fragment>`,
        );
    };
  }
  function include(node) {
    if (node.isMesh && !node.material.userData?.pavement) node.layers.enable(5);
  }
  // Keep ground and water out of the mirror and do not sample a bound render target.
  function register(objects) {
    for (const root of objects) root.traverse(include);
  }
  function render(now, height, amount, force) {
    state.wetness.value = amount;
    if (!amount) return;
    if (!force && now - last < 30) return;
    // The slightly defocused reflections need no more pixels than the view.
    // Use stable sizes so an adaptive foreground does not reallocate every frame.
    const width = renderer.domElement.width;
    if (width < 768) target.setSize(384, 216);
    else target.setSize(768, 432);
    last = now;
    view.position.copy(cam.position);
    view.position.y = height * 2 - cam.position.y;
    cam.getWorldDirection(focus);
    focus.y *= -1;
    view.up.set(0, -1, 0);
    view.lookAt(focus.add(view.position));
    view.updateMatrixWorld();
    view.projectionMatrix.copy(cam.projectionMatrix);
    // Oblique near plane clips geometry under the sidewalk, including foundations.
    plane.normal.set(0, 1, 0);
    plane.constant = -height + 0.045;
    plane.applyMatrix4(view.matrixWorldInverse);
    clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const e = view.projectionMatrix.elements;
    q.set(
      (Math.sign(clip.x) + e[8]) / e[0],
      (Math.sign(clip.y) + e[9]) / e[5],
      -1,
      (1 + e[10]) / e[14],
    );
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x;
    e[6] = clip.y;
    e[10] = clip.z + 1;
    e[14] = clip.w;
    state.wetProjection.value.multiplyMatrices(
      view.projectionMatrix,
      view.matrixWorldInverse,
    );
    const shadow = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(target);
    renderer.render(scene, view);
    renderer.setRenderTarget(null);
    renderer.shadowMap.needsUpdate = shadow;
  }
  return { coat, register, render };
}
