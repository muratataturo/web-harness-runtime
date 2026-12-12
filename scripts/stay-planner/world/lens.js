import * as T from "three";
// Work in linear light. Downsample bright fragments before gathering the halo,
// keeping full-resolution texture reads out of the wide blur.
export function lens(renderer, small) {
  const size = new T.Vector2(),
    inv = new T.Vector2();
  const frame = new T.WebGLRenderTarget(1, 1, {
    samples: small ? 0 : 4,
    colorSpace: T.SRGBColorSpace,
  });
  const glow = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2));
  const uniforms = {
    frame: { value: frame.texture },
    glow: { value: glow.texture },
    inv: { value: inv },
  };
  const pass = (code) =>
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: `varying vec2 coord;
 void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `varying vec2 coord;
 uniform sampler2D frame,glow;
 uniform vec2 inv;
 void main(){
 ${code}
 }`,
    });
  const extract = pass(`
 vec3 c=vec3(0.);
 for(int j=0;j<4;j++){
 vec2 o=vec2(float(j/2),float(j-2*(j/2)))-.5;
 vec3 v=texture2D(frame,coord+o*inv*3.).rgb;
 c+=v*smoothstep(.43,.96,dot(v,vec3(.36,.52,.12)));
 }
 gl_FragColor=vec4(c*.25,1.);
 `);
  const composite = pass(`
 vec3 base=texture2D(frame,coord).rgb;
 vec3 hot=texture2D(glow,coord).rgb;
 vec2 dir=vec2(1.,0.);
 for(int j=1;j<14;j++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 hot+=texture2D(glow,coord+inv*dir*(float(j)*2.35)).rgb;
 }
 vec3 c=base+hot*vec3(.044,.034,.025);
 c=mix(c,vec3(.018,.032,.069),.16*(1.-smoothstep(.0,.24,c.g)));
 c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.075);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 `);
  return (scene, view) => {
    renderer.getDrawingBufferSize(size);
    inv.set(1 / size.x, 1 / size.y);
    frame.setSize(size.x, size.y);
    glow.setSize(Math.max(1, size.x >> 2), Math.max(1, size.y >> 2));
    renderer.setRenderTarget(frame);
    renderer.render(scene, view);
    quad.material = extract;
    renderer.setRenderTarget(glow);
    renderer.render(quad, camera);
    renderer.setRenderTarget(null);
    quad.material = composite;
    renderer.render(quad, camera);
  };
}
