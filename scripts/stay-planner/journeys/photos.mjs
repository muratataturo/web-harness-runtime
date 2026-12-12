import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dir } from "./fetch.mjs";
// Only for local reference. Photo rights remain with the respective venues.
export const photos = [
  [
    "osaka",
    "12:00",
    "道頓堀 今井",
    "https://www.d-imai.com/app/uploads/2020/10/kitsune-udon.png",
  ],
  [
    "osaka",
    "13:15",
    "純喫茶アメリカン",
    "https://www.junkissa-american.com/shared/img/index/open_slide01.jpg",
  ],
  [
    "kyoto",
    "11:15",
    "釜座",
    "https://www.kamanza.co.jp/wp-content/uploads/shop_img005.jpg",
  ],
  ["kyoto", "14:35", "高台寺", "https://www.kodaiji.com/img/haikan.jpg"],
  [
    "yokohama",
    "13:45",
    "横浜赤レンガ倉庫",
    "https://www.yokohama-akarenga.jp/assets/img/upload/20260319/img_cafe11_detail01.png",
  ],
  [
    "yokohama",
    "19:00",
    "よこはまコスモワールド",
    "https://cosmoworld.jp/wp-content/uploads/2025/03/fv-image01-2.jpg",
  ],
  [
    "oshiage",
    "14:25",
    "すみだ水族館",
    "https://www.sumida-aquarium.com/assets/images/cafe01_Csirx66Y_Z1rs8Fx.jpg",
  ],
];
if (
  process.argv[1].endsWith("photos.mjs") &&
  process.argv.includes("--download")
) {
  for (const [i, [, , , url]] of photos.entries()) {
    const path = dir + "photo" + i;
    if (!existsSync(path))
      execFileSync("curl", [
        "-fsSL",
        "--retry",
        "2",
        "--max-time",
        "30",
        url,
        "-o",
        path,
      ]);
  }
}
