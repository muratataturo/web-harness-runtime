import * as T from "three";
export function waterSurface(map) {
  const mesh = new T.Mesh(
    new T.PlaneGeometry(2048, 2048),
    new T.ShaderMaterial({
      uniforms: {
        photo: { value: map },
        time: { value: 0 },
        sunset: { value: 0 },
        reflection: { value: null },
        projection: { value: new T.Matrix4() },
        close: { value: 0 },
      },
      vertexShader: `varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader: `varying vec3 p;
 uniform float time,sunset,close;
 uniform sampler2D photo,reflection;
 uniform mat4 projection;
 float hash(vec2 p){
 vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){
 vec2 f=fract(p),j=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(j),hash(j+vec2(1.,0.)),f.x),mix(hash(j+vec2(0.,1.)),hash(j+1.),f.x),f.y);}
 void main(){
 vec3 eye=normalize(cameraPosition-p);
 float dist=distance(cameraPosition,p);
 float size=mix(1.,.047,smoothstep(50.,970.,dist));
 vec2 uv=p.xz*size;
 vec2 a=vec2(.83*uv.x+uv.y*.23,uv.y*2.47-uv.x*1.38);
 float wave=noise(a+vec2(.16,.38)*time)*.51+noise(a*2.05-vec2(.24,.5)*time)*.32+noise(uv*.45-time*.12)*.17;
 float crosswave=noise(a*3.51+vec2(.26,.82)*time)*.37+noise(a*1.44-time*.47)*.63;
 vec3 n=normalize(vec3((wave-.5)*.39,1.,(crosswave-.5)*.36));
 vec3 reflected=reflect(-eye,n);
 float ndotv=clamp(dot(n,eye),.0,1.);
 float fresnel=.072+.84*pow(1.-ndotv,3.3);
 float glint=max(.0,dot(reflected,normalize(vec3(.18,mix(.32,.084,sunset),1.))));
 vec3 blue=mix(vec3(.012,.074,.094),vec3(.034,.205,.227),wave);
 vec3 color=mix(blue,blue*vec3(.81,.52,.62),sunset);
 vec3 sky=mix(vec3(.35,.58,.84),vec3(.86,.28,.118),sunset);
 if(close>.0){
 vec4 hit=projection*vec4(p,1.);
 vec2 st=hit.xy/hit.w*.5+.5;
 vec2 warp=vec2(n.x,n.z)*vec2(.18,.34)*smoothstep(0.,3.,dist);
 vec3 mirror=texture2D(reflection,clamp(st+warp,.001,.999)).rgb;
 sky=mix(sky,mirror,close*(1.-smoothstep(110.,410.,dist)));
 }
 color=mix(color,sky,fresnel);
 float shimmer=pow(glint,22.);
 color+=mix(vec3(.9,.92,1.),vec3(1.,.52,.13),sunset)*(14.*pow(glint,1045.)+1.34*pow(glint,140.)+.16*shimmer);
 vec2 u=p.xz/2048.;
 float rim=smoothstep(0.,.12,min(min(u.x,1.-u.x),min(u.y,1.-u.y)));
 vec3 local=texture2D(photo,vec2(u.x,1.-u.y)).rgb;
 vec3 air=mix(vec3(.48,.65,.74),vec3(.86,.44,.19),sunset);
 gl_FragColor=vec4(mix(mix(local*.78,color,rim),air,.38*smoothstep(650.,2150.,dist)),1.);}`,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(1024, 0.19, 1024);
  return mesh;
}
// Reflect the visible waterfront, not the whole 2km district, through the tidal plane.
export function mirrorPass(renderer, scene, cam, sea) {
  const target = new T.WebGLRenderTarget(608, 342);
  const reflection = new T.PerspectiveCamera();
  reflection.layers.set(3);
  const focus = new T.Vector3(),
    u = sea.material.uniforms;
  u.reflection.value = target.texture;
  let last = -500;
  return (now, near, force) => {
    u.time.value = now * 0.001;
    u.close.value = near ? 1 : 0;
    if (!near || (!force && now - last < 64)) return;
    last = now;
    reflection.position.copy(cam.position);
    reflection.position.y = 2 * sea.position.y - cam.position.y;
    cam.getWorldDirection(focus);
    focus.y *= -1;
    reflection.up.set(0, -1, 0);
    reflection.lookAt(focus.add(reflection.position));
    reflection.projectionMatrix.copy(cam.projectionMatrix);
    reflection.updateMatrixWorld();
    u.projection.value.multiplyMatrices(
      reflection.projectionMatrix,
      reflection.matrixWorldInverse,
    );
    const shadow = renderer.shadowMap.needsUpdate;
    renderer.shadowMap.needsUpdate = false;
    renderer.setRenderTarget(target);
    renderer.render(scene, reflection);
    renderer.setRenderTarget(null);
    renderer.shadowMap.needsUpdate = shadow;
  };
}
