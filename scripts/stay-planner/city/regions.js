export const regions = {
  sakae: {
    lat: 35.16185,
    lon: 136.90136,
    halfX: 452,
    halfZ: 553,
    id: "23106_bldg_lod2",
    name: "白川公園・大須",
  },
  east: {
    lat: 35.15848,
    lon: 136.97526,
    halfX: 302,
    halfZ: 265,
    id: "23101_bldg_lod1",
    name: "東山動植物園",
  },
  lake: {
    lat: 34.68821,
    lon: 137.60253,
    halfX: 490,
    halfZ: 336,
    id: "22133_bldg_lod2",
    name: "弁天島",
  },
};
export function axes({ lat, lon }) {
  const p = (lat * Math.PI) / 180,
    l = (lon * Math.PI) / 180;
  const c = Math.cos(p),
    s = Math.sin(p),
    r = Math.sqrt(1 - 0.00669437999014 * s * s);
  const north = 110574.27582 / r ** 3,
    east = (111319.49079 * c) / r;
  const anchor = [
    ((6378137 * c) / r) * Math.cos(l),
    ((6378137 * c) / r) * Math.sin(l),
    (6335439.32729 * s) / r,
  ];
  return {
    east,
    north,
    xy: (a, b) => [(b - lon) * east, (lat - a) * north],
    geo: (x, z) => [lat - z / north, lon + x / east],
    ecef: (X, Y, Z) => {
      const x = X - anchor[0],
        y = Y - anchor[1],
        z = Z - anchor[2],
        a = x * Math.cos(l) + y * Math.sin(l);
      return [-x * Math.sin(l) + y * Math.cos(l), c * a + s * z, a * s - c * z];
    },
  };
}
export function tile([lat, lon], zoom) {
  const n = 2 ** zoom;
  return [
    ((lon + 180) / 360) * n,
    ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * n) / 2,
  ];
}
