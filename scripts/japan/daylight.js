import * as T from "three";
// One direction for the bright disc, atmospheric scattering and the glints in the channel.
export async function daylight(env, scene) {
  const image = new Image();
  image.src = window.evening;
  await image.decode();
  const glow = new T.Texture(image);
  glow.colorSpace = T.SRGBColorSpace;
  glow.needsUpdate = true;
  glow.mapping = T.EquirectangularReflectionMapping;
  const uniforms = {
    day: { value: env.sky },
    dusk: { value: glow },
    late: { value: 0 },
  };
  const shader = new T.ShaderMaterial({
    depthWrite: false,
    side: T.BackSide,
    uniforms,
    vertexShader: `varying vec3 ray;void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*ray,1.);gl_Position=p.xyww;}`,
    fragmentShader: `varying vec3 ray;uniform sampler2D day,dusk;uniform float late;
 void main(){
 vec3 v=normalize(ray);
 vec2 uv=vec2(atan(v.z,v.x)*.15915494+.5,asin(clamp(v.y,-1.,1.))*.31830989+.5);
 vec3 clouds=texture2D(day,uv).rgb;
 vec3 eve=texture2D(dusk,vec2(fract(uv.x-.121),clamp(uv.y-.018,.5,1.))).rgb;
 vec3 sun=normalize(vec3(.18,mix(.32,.084,late),1.));
 float dist=length(v-sun);
 float high=smoothstep(.0,.5,v.y);
 vec3 sky=mix(mix(vec3(.7,.83,.9),clouds*1.21,smoothstep(.0,.2,v.y)),eve*mix(vec3(2.3,1.14,.72),vec3(.76,.66,.93),high),late);
 sky+=vec3(1.,.44,.12)*late*.13*clouds;
 vec3 hue=mix(vec3(1.,.93,.77),vec3(1.,.52,.21),late);
 sky+=hue*(.052/(dist+.043)+1.91*exp(-18.*dist)+18.*(1.-smoothstep(.012,.014,dist)));
 gl_FragColor=vec4(sky,1.);
 }`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(1, 56, 28), shader);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  dome.layers.enable(3);
  scene.add(dome);
  return (dusk) => {
    uniforms.late.value = +dusk;
    scene.environment = dusk ? glow : env.city;
    scene.fog = new T.FogExp2(dusk ? 0xffb57e : 0xb0cddd, 0.00064);
  };
}
// Reduce frame cost only when measured render times require it. Static views retain full detail.
export function film(renderer, world, camera) {
  const size = new T.Vector2();
  const type = renderer.extensions.has("EXT_color_buffer_float")
    ? T.HalfFloatType
    : T.UnsignedByteType;
  const target = new T.WebGLRenderTarget(1, 1, {
    type,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    samples: Math.min(2, renderer.capabilities.maxSamples),
  });
  const blur = new T.WebGLRenderTarget(1, 1, { type });
  const screen = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const vertexShader = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
  const uniforms = {
    source: { value: target.texture },
    z: { value: target.depthTexture },
    bloom: { value: blur.texture },
    size: { value: size },
    inv: { value: camera.projectionMatrixInverse },
    late: { value: 0 },
    inside: { value: 0 },
    focus: { value: 0 },
  };
  const pass = (fragmentShader) =>
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      vertexShader,
      fragmentShader,
      uniforms,
    });
  const glow = pass(`varying vec2 v;uniform sampler2D source;uniform vec2 size;
 void main(){
 vec3 total=vec3(0.);
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
 vec3 c=texture2D(source,v+vec2(float(x),float(y))*2.3/size).rgb;
 total+=clamp(c-.79,0.,4.);}
 gl_FragColor=vec4(total/9.,1.);
 }`);
  const color =
    pass(`varying vec2 v;uniform sampler2D source,z,bloom;uniform vec2 size;uniform mat4 inv;uniform float late,inside,focus;
 vec3 point(vec2 p){
 vec4 q=inv*vec4(p*2.-1.,texture2D(z,p).r*2.-1.,1.);
 return q.xyz/q.w;
 }
 void main(){
 vec3 p=point(v),n=normalize(cross(dFdx(p),dFdy(p)));
 float dist=-p.z;
 float rad=mix(1.21,.58,inside);
 float pixel=clamp(rad*size.y/(dist*inv[1][1]*2.),3.,98.);
 float t=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
 vec2 d=vec2(cos(t),sin(t));
 float ao=0.;
 if(dist<140.)for(int i=0;i<16;i++){
 d=mat2(-.73737,.67549,-.67549,-.73737)*d;
 float k=(float(i)+1.)/16.;
 vec3 vec=point(v+d*(1.8+pixel*k*k)/size)-p;
 float l=length(vec);
 ao+=max(.0,dot(n,vec)/max(l,.00001)-.065)*max(0.,1.-l/rad);
 }
 vec3 b=texture2D(bloom,v).rgb;
 vec2 dir=vec2(.0,1.);
 for(int i=0;i<12;i++){
 dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 b+=texture2D(bloom,v+dir*(6.+2.7*float(i))/size).rgb;
 }
 vec3 c=texture2D(source,v).rgb;
 vec2 s=vec2(1.,0.)/size;
 vec3 sharp=c*4.-texture2D(source,v+s).rgb-texture2D(source,v-s).rgb-texture2D(source,v+s.yx).rgb-texture2D(source,v-s.yx).rgb;
 c+=clamp(sharp,-c*.5,c*.65)*.14;
 // Defocus depends on diopter difference to the surface under the reticle.
 float plane=focus>0.?max(.25,-point(vec2(.5)).z):1.;
 float coc=focus*smoothstep(.27,.98,abs(1./plane-1./max(.1,dist)));
 if(coc>.001){
   vec3 acc=c;
   for(int j=0;j<22;j++){
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
    acc+=texture2D(source,v+dir*sqrt(float(j)+1.)*vec2(size.y/size.x,1.)*.00155*coc).rgb;
   }
   c=acc/23.;
 }
 c*=clamp(1.-.18*ao,.3,1.)*mix(.91,1.13,inside);
 c+=b*(.013+.012*late);
 c*=1.11-.65*dot(v-.5,v-.5);
 vec3 mapped=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 mapped+=vec3(.004,.01,.016)*pow(1.-mapped.g,3.);
 gl_FragColor=vec4(mapped,1.);
 #include <colorspace_fragment>
 }`);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), glow);
  screen.add(quad);
  let scale = 1,
    slow = 0,
    fast = 0;
  return (indoor, dusk, moving, dt, focus) => {
    uniforms.focus.value = focus;
    if (moving && dt > 0) {
      slow = dt > 0.041 ? slow + 1 : 0;
      fast = dt < 0.023 ? fast + 1 : 0;
      if (slow > 9) {
        scale = Math.max(0.76, scale - 0.12);
        slow = 0;
      }
      if (fast > 60) {
        scale = Math.min(1, scale + 0.12);
        fast = 0;
      }
    }
    renderer.getDrawingBufferSize(size);
    if (moving) size.multiplyScalar(scale).floor();
    target.setSize(size.x, size.y);
    blur.setSize(Math.ceil(size.x / 6), Math.ceil(size.y / 6));
    uniforms.late.value = +dusk;
    uniforms.inside.value = +indoor;
    renderer.setRenderTarget(target);
    renderer.render(world, camera);
    quad.material = glow;
    renderer.setRenderTarget(blur);
    renderer.render(screen, ortho);
    quad.material = color;
    renderer.setRenderTarget(null);
    renderer.render(screen, ortho);
  };
}
