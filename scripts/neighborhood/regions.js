import { areas } from "../stay-planner/journeys/areas.js";
export const regions = {
  port: {
    ...areas.yokohama,
    name: "桜木町・馬車道・新港",
    lat: 35.45188,
    lon: 139.6344,
    halfX: 640,
    halfZ: 462,
    atlasSize: 768,
  },
  senso: {
    ...areas.asakusa,
    name: "浅草・雷門・花川戸",
    lat: 35.7116,
    lon: 139.79599,
    halfX: 370,
    halfZ: 458,
    atlasSize: 768,
  },
};
