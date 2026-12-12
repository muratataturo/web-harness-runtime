import * as T from "three";
import sky from "./dawn.webp";
import atlas from "./materials.webp";
let sheet, clouds;
const decodes = [];
function load(src) {
  const image = new Image(),
    texture = new T.Texture(image);
  image.src = src;
  decodes.push(
    image.decode().then(() => {
      texture.needsUpdate = true;
    }),
  );
  return texture;
}
export function panorama() {
  return (clouds ??= load(sky));
}
export function fabric() {
  if (!sheet) {
    sheet = load(atlas);
    sheet.anisotropy = 4;
  }
  return sheet;
}
// Linear light material sampling with mirrored repeats inside a single atlas cell.
export const swatch = `
 uniform sampler2D sheet;
 vec3 textile(vec2 cell,vec2 st){
 vec2 uv=cell+.009+.482*abs(2.*fract(st*.5)-1.);
 return pow(texture2D(sheet,uv).rgb,vec3(2.2));
 }
`;
export function timbers() {
  const mat = new T.MeshLambertMaterial();
  mat.onBeforeCompile = (s) => {
    s.uniforms.sheet = { value: fabric() };
    s.vertexShader =
      "varying vec2 plank;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 vec3 sizes=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec2 side=abs(normal.y)>.5?sizes.xz:abs(normal.x)>.5?sizes.zy:sizes.xy;
 plank=uv*side;
 if(side.x<side.y)plank=plank.yx;
 plank+=instanceMatrix[3].xz;
 `,
      );
    s.fragmentShader =
      swatch +
      "varying vec2 plank;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec3 wood= textile(vec2(0.),plank/vec2(2.,1.6));
 diffuseColor.rgb*=.54+2.9*wood.rrr;
 `,
      );
  };
  return mat;
}

// Project the painted skyline onto curved panels using the moving view vector.
export function glazing() {
  const glass = new T.MeshStandardMaterial({
    roughness: 0.21,
    metalness: 0.17,
  });
  glass.onBeforeCompile = (s) => {
    s.uniforms.panorama = { value: panorama() };
    s.fragmentShader =
      "uniform sampler2D panorama;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 vec3 dir=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 vec2 skyUV=vec2(.5+atan(dir.x,-dir.z)*.158,.127+abs(dir.y)*.756);
 vec3 sky=pow(texture2D(panorama,skyUV).rgb,vec3(2.2));
 sky=mix(sky.bgr*.61,sky,smoothstep(-.071,.028,dir.y));
 float shine=dot(sky,vec3(.21,.72,.07));
 outgoingLight=mix(outgoingLight,vec3(.82,.89,.95)*(.15+shine*.56),.56);
 #include <opaque_fragment>`,
      );
  };
  return glass;
}
export function textureReady() {
  panorama();
  fabric();
  return Promise.all(decodes);
}
