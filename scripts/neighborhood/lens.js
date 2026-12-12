import * as T from "three";
// Depth reconstruction keeps the ambient contact term anchored while walking.
export function lens(renderer, scene, camera) {
  const size = new T.Vector2();
  const target = new T.WebGLRenderTarget(1, 1, {
    type: renderer.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    samples: Math.min(4, renderer.capabilities.maxSamples),
  });
  const stage = new T.Scene(),
    eye = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    colorBuffer: { value: target.texture },
    depthBuffer: { value: target.depthTexture },
    inv: { value: camera.projectionMatrixInverse },
    resolution: { value: size },
    radius: { value: 0.54 },
    exposure: { value: 1 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
 varying vec2 vUv;
 void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
 varying vec2 vUv;
 uniform sampler2D colorBuffer,depthBuffer;
 uniform mat4 inv;
 uniform vec2 resolution;
 uniform float radius,exposure;
 vec3 reconstruct(vec2 uv){
 vec4 p=inv*vec4(uv*2.-1.,texture2D(depthBuffer,uv).r*2.-1.,1.);
 return p.xyz/p.w;
 }
 float shadow(vec2 uv){
 vec3 p=reconstruct(uv);
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 if(p.z< -180.)return 1.;
 float sum=0.;
 float pixelRange=clamp(radius*resolution.y/(-p.z*inv[1][1]*2.),4.,116.);
 float seed=6.2831*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 vec2 v=vec2(cos(seed),sin(seed));
 for(int i=0;i<26;i++){
 v=mat2(-.73737,.67549,-.67549,-.73737)*v;
 float s=(float(i)+1.)/26.;
 vec2 q=uv+(1.3+pixelRange*s*s)*v/resolution;
 vec3 ray=reconstruct(q)-p;float d=length(ray);
 sum+=max(dot(n,ray)/max(d,.0001)-.082,0.)*max(1.-d/radius,0.);
 }
 return clamp(1.-sum*.126,.23,1.);
 }
 void main(){
 vec3 linear=texture2D(colorBuffer,vUv).rgb;
 float ao=shadow(vUv);
 vec3 light=linear*exposure*ao;
 float edge=dot(vUv-.5,vUv-.5);
 light*=1.075-.48*edge;
 // Compress bright practical lights while retaining the texture of white walls.
 vec3 mapped=clamp((light*(2.51*light+.03))/(light*(2.43*light+.59)+.14),0.,1.);
 gl_FragColor=vec4(mapped,1.);
 #include <colorspace_fragment>
 }`,
  });
  stage.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return (mode, dusk, moving) => {
    renderer.getDrawingBufferSize(size);
    if (moving) size.multiplyScalar(0.55).floor().max(new T.Vector2(1, 1));
    if (size.x !== target.width || size.y !== target.height)
      target.setSize(size.x, size.y);
    uniforms.radius.value =
      mode === "front" ? 2.3 : mode === "plan" ? 1.1 : 0.53;
    uniforms.exposure.value =
      mode === "front" ? (dusk ? 0.97 : 0.82) : dusk ? 1.03 : 0.94;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(stage, eye);
  };
}
