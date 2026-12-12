import { lens } from "./lens.js";
import { panorama } from "./textures.js";
import * as T from "three";
const noise = `
float hash(vec2 p){
 vec3 a=fract(vec3(p.xyx)*.1031);
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float n(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fb(vec2 p){
 return n(p)*.51+n(p*2.17)*.26+n(p*4.31)*.14+n(p*8.83)*.065+n(p*19.)*.025;
}
`;
const vertexShader = `varying vec3 v;
void main(){v=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);}
`;
const fragmentShader = `
varying vec3 v;
uniform sampler2D panorama;
uniform vec3 sun;
uniform float dusk,t,night;
${noise}
void main(){
 vec3 d=normalize(v-cameraPosition);
 float y=max(.0,d.y);
 float r=length(d-sun);
 float h=pow(y,.57);
 vec3 teal=mix(vec3(.94,.99,1.),vec3(.085,.39,.74),smoothstep(.0,.85,h));
 vec3 peach=mix(vec3(1.,.843,.57),vec3(.29,.34,.68),smoothstep(.0,.92,h));
 vec3 col=mix(teal,peach,dusk);
 col+=vec3(1.,.55,.18)*exp(-r*3.3)*(.22+.52*dusk);
 vec2 p=d.xz/(.045+y)*.64+vec2(.005*t,1.);
 float f=fb(p+fb(p*1.7)*.64);
 float c=smoothstep(.497,.57,f)*smoothstep(.005,.12,y);
 vec3 cl=mix(vec3(.69,.82,.97),vec3(.625,.49,.67),dusk);
 cl=mix(cl,vec3(1.,.988,.924)-dusk*vec3(0.,.185,.35),smoothstep(.08,.28,.75-f+.08*sin(p.y*4.)));
 cl+=vec3(.43,.3,.19)*(1.-smoothstep(.52,.59,f))*(.45+exp(-2.*r));
 col=mix(col,cl,c*.95);
 col+=vec3(1.,.68,.29)*.6*exp(-r*10.);
 col=mix(col,vec3(1.,1.,.9),1.-smoothstep(.042,.045,r));
 // Wrap all the way around without a second sun or a seam at the poles.
 float theta=atan(d.x,-d.z);
 vec2 uv=vec2(.5+theta*.414,.124+asin(clamp(d.y,-1.,1.))*.98);
 uv.x=1.-abs(mod(uv.x,2.)-1.);
 vec3 painting=texture2D(panorama,clamp(uv,.006,.993)).rgb;
 painting=mix(vec3(1.,.69,.424),painting,smoothstep(.005,.057,y));float morning=1.-dusk;
 float l=dot(painting,vec3(.299,.587,.114));
 vec3 blue=mix(vec3(.17,.58,.89),vec3(1.,.995,.92),smoothstep(.41,.93,l));
 painting=mix(painting,blue,morning*max(.21,1.-smoothstep(.12,.56,y)));
 float painted=(1.-smoothstep(.61,.84,y))*(1.-smoothstep(2.13,2.98,abs(theta)));
 col=mix(col,painting,painted);
 col+=vec3(1.,.84,.47)*morning*exp(-r*21.);
 vec3 dark=mix(vec3(.27,.22,.46),vec3(.033,.067,.20),smoothstep(0.,.42,y));
 vec2 star=floor(d.xy*424.);
 dark+=.124*painting*painted+.065*c+smoothstep(.997,1.,hash(star))*smoothstep(.015,.23,y);
 float lunar=length(d-normalize(vec3(.29,.354,-1.)));
 dark+=vec3(.66,.84,1.)*(1.-smoothstep(.041,.044,lunar)+.37*exp(-lunar*13.));
 gl_FragColor=vec4(pow(max(vec3(0.),mix(col,dark,night)),vec3(2.2)),1.);
}
`;
const waterShader = `
varying vec3 v;
uniform sampler2D mirror;
uniform mat4 ref;
uniform float t,dusk,night;
uniform vec3 sun;
${noise}
void main(){
 vec3 view=normalize(cameraPosition-v);
 vec2 p=v.xz*vec2(.73,2.5);
 float dist=distance(v,cameraPosition);
 float s=n(p*.24-t*.43)+.5*n(p*.5+t*.56)+.2*n(1.65*p-t);
 vec4 q=ref*vec4(v,1.);
 vec2 uv=q.xy/q.w*.5+.5;
 uv+=vec2((n(p*.35+t*.23)-.5)*.008,(s-.8)*.038);
 vec3 sky=pow(texture2D(mirror,clamp(uv,.002,.998)).rgb,vec3(.4545));
 float f=pow(1.-max(.0,view.y),2.4);
 float shadow=1.-smoothstep(12.,48.,dist);
 vec3 col=mix(vec3(.10,.61,.66),vec3(.065,.39,.51),dusk*.75);
 col+=vec3(.04,.14,.07)*shadow+vec3(.045,.04,.025)*s;
 col=mix(col,sky,smoothstep(0.,1.,.24+.67*f));
 float glint=pow(max(dot(normalize(view.xz),-normalize(sun.xz)),0.),155.);
 col*=1.-night*.45;
 col+=vec3(1.,.78,.39)*(1.-night)*glint*(.12+smoothstep(.86,1.24,s)*1.3)*(.17+.83*dusk);
 col+=vec3(.43,.52,.56)*(smoothstep(1.27,1.42,s)+smoothstep(.78,.93,n(p*vec2(.38,1.5)+t*.48))*.34)*exp(-dist*.011);
 gl_FragColor=vec4(pow(max(col,vec3(.0)),vec3(2.2)),1.);
}
`;
export function atmosphere(scene, renderer, small) {
  const finish = lens(renderer, small);
  const sun = new T.Vector3(),
    t = { value: 0 },
    dusk = { value: 1 },
    night = { value: 0 },
    common = { night, sun: { value: sun }, t, dusk };
  const sky = new T.Mesh(
    new T.SphereGeometry(700, 36, 20),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: T.BackSide,
      uniforms: { ...common, panorama: { value: panorama() } },
      depthWrite: false,
    }),
  );
  sky.layers.enable(1);
  sky.renderOrder = -100;
  const mirror = new T.WebGLRenderTarget(small ? 384 : 768, small ? 224 : 448);
  const reflected = new T.PerspectiveCamera(),
    ref = new T.Matrix4();
  const water = new T.Mesh(
    new T.PlaneGeometry(1300, 1300),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: waterShader,
      uniforms: {
        ...common,
        ref: { value: ref },
        mirror: { value: mirror.texture },
      },
    }),
  );
  water.rotation.x = -Math.PI / 2;
  const light = new T.DirectionalLight(),
    hemi = new T.HemisphereLight(0xfff7ee, 0xb9b3cd);
  light.castShadow = true;
  Object.assign(light.shadow.camera, {
    left: -29,
    right: 29,
    top: 29,
    bottom: -29,
    near: 1,
    far: 155,
  });
  light.shadow.mapSize.setScalar(small ? 1024 : 2048);
  light.shadow.normalBias = 0.026;
  light.shadow.bias = -0.00028;
  light.shadow.radius = 2.7;
  scene.add(sky, water, light, light.target, hemi);
  scene.fog = new T.FogExp2(0xffdaad, 0.0044);
  function hour(d) {
    night.value = Math.max(0, d - 1);
    d = Math.min(d, 1);
    dusk.value = d;
    sun.set(0, 0.58 - 0.507 * d, -1).normalize();
    light.color.set(0xfff4d6).lerp(new T.Color(0xffbd74), d);
    light.intensity = 2.24 + d * 0.52 - night.value * 1.84;
    hemi.color.set(0xeaf6ff).lerp(new T.Color(0xffebee), d);
    hemi.intensity = 1.86 - 0.34 * d - night.value * 0.64;
    hemi.color.lerp(new T.Color(0x7393e0), night.value);
    scene.fog.color
      .set(0xc8e6fb)
      .lerp(new T.Color(0xffd3ac), d)
      .lerp(new T.Color(0x403867), night.value);
  }
  function paint(camera, player, time, refresh) {
    t.value = time;
    light.target.position.copy(player);
    light.position
      .copy(player)
      .add(new T.Vector3(-32, 55 - dusk.value * 26, -39));
    sky.position.copy(camera.position);
    if (refresh) {
      reflected.copy(camera);
      reflected.layers.set(1);
      reflected.position.y *= -1;
      const d = camera.getWorldDirection(new T.Vector3());
      d.y *= -1;
      reflected.lookAt(d.add(reflected.position));
      reflected.updateMatrixWorld();
      ref.multiplyMatrices(
        reflected.projectionMatrix,
        reflected.matrixWorldInverse,
      );
      renderer.setRenderTarget(mirror);
      renderer.shadowMap.autoUpdate = false;
      renderer.render(scene, reflected);
      renderer.setRenderTarget(null);
      renderer.shadowMap.autoUpdate = true;
    }
    finish(scene, camera);
  }
  return { paint, hour, t };
}
