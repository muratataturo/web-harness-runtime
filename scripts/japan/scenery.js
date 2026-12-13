import * as T from "three";
import { architect } from "../neighborhood/architecture.js";
import { facadeMap } from "../neighborhood/surfaces.js";
import { interior } from "../neighborhood/interior.js";

// x points right, -z leads into the view. Dimensions are in metres.
export function scenery(stop, inside) {
  const { kind: k, name } = stop;
  const g = new T.Group(),
    a = architect();
  const seed = Array.from(name).reduce(
    (n, c) => (Math.imul(n, 31) + c.codePointAt(0)) >>> 0,
    17,
  );
  const has = (s) => s.split(" ").includes(k);
  const views = [],
    barriers = [];
  let clear;
  const view = (title, x, y, z, tx, ty, tz) =>
    views.push({
      title,
      x,
      y,
      z,
      yaw: Math.atan2(x - tx, z - tz),
      pitch: Math.atan2(ty - y, Math.hypot(tx - x, tz - z)),
    });
  const b = (...args) => a.box(g, ...args),
    t = (...args) => a.tube(g, ...args),
    s = (...args) => a.soft(g, ...args);
  const { texture, glazing, rand } = a;
  const stone = texture("cement", "#e3ded5"),
    wood = texture("wood", "#b48762"),
    dark = texture("wood", "#60402c"),
    plaster = texture("plaster", "#f9f7ed"),
    brick = texture("brick", "#d08467"),
    tile = texture("tile", "#e2dfdb"),
    timber = texture("floor", "#ecc491");
  const iron = "#253032",
    gold = "#cd964a",
    light = "+#fff0cc",
    red = "#a02c1a",
    glass = glazing("#809eb0"),
    accent = ["#1b5357", "#563037", "#183553", "#953a26", "#6f5235"][seed % 5];
  const sides = [-1, 1];
  const tree = (x, z, h, i = 0) => a.tree(g, x, 0, z, h, i);
  function edge(x, z, w, d) {
    barriers.push([x, z, w / 2 + 0.22, d / 2 + 0.22]);
  }
  function limit(w, back, front) {
    clear = (x, z) =>
      Math.abs(x) < w &&
      z > back &&
      z < front &&
      !barriers.some(
        ([cx, cz, u, v]) => Math.abs(x - cx) < u && Math.abs(z - cz) < v,
      );
  }
  function bench(x, z) {
    for (let j = 0; j < 5; j++) b(wood, x, 0.45, z + j * 0.1, 2, 0.085, 0.094);
    for (const side of sides)
      b(iron, x + side * 0.79, 0.21, z + 0.2, 0.1, 0.42, 0.42);
    edge(x, z + 0.2, 2, 0.55);
  }
  function lantern(x, z, h = 2.3) {
    t(iron, x, h * 0.5, z, 0.066, h, 0.066);
    b(iron, x, h + 0.45, z, 0.48, 0.08, 0.48);
    b(light, x, h + 0.18, z, 0.36, 0.46, 0.36);
    b(iron, x, h - 0.08, z, 0.42, 0.08, 0.42);
    for (const i of sides)
      for (const j of sides)
        b(iron, x + i * 0.18, h + 0.18, z + j * 0.18, 0.025, 0.48, 0.025);
  }
  function fence(x, z, n) {
    for (let i = 0; i <= n; i++)
      b(iron, x + i * 1.6, 0.52, z, 0.055, 1.04, 0.055);
    for (let i = 0; i < 4; i++)
      b(
        i === 3 ? wood : iron,
        x + n * 0.8,
        0.2 + i * 0.27,
        z,
        n * 1.6,
        0.04,
        0.055,
      );
  }
  function roof(x, y, z, w, d, rise = 0.36) {
    const h = w * 0.5 * rise;
    for (const dir of sides) {
      const length = (w / 2) * Math.hypot(1, rise);
      b(
        iron,
        x + dir * w * 0.25,
        y + h * 0.5,
        z,
        length + 0.14,
        0.2,
        d,
        0,
        -dir * Math.atan(rise),
      );
      b(
        dark,
        x + dir * w * 0.25,
        y + h * 0.5 - 0.15,
        z,
        length,
        0.22,
        d - 0.16,
        0,
        -dir * Math.atan(rise),
      );
      for (let j = 0; j < d; j += 0.38)
        b(
          "#485353",
          x + dir * w * 0.25,
          y + h * 0.5 + 0.14,
          z + d * 0.5 - j,
          length,
          0.082,
          0.075,
          0,
          -dir * Math.atan(rise),
        );
    }
    b("#404746", x, y + h + 0.15, z, 0.31, 0.32, d + 0.32);
  }
  function streets() {
    const shopping = has("street lane arcade market stalls chinatown meal");
    const covered = has("arcade market");
    const half = k === "lane" ? 2.15 : 3.7;
    const traditional = has("samurai old warehouse shop");
    b(k === "slope" ? stone : tile, 0, -0.1, 0, 75, 0.2, 75);
    for (const dir of sides) {
      b(dark, dir * (half - 0.46), 0.01, 0, 0.095, 0.018, 58);
      for (let j = 0; j < 10; j++) {
        const z = 14 - j * 4.6,
          side = dir * half;
        const mat = traditional ? plaster : facadeMap("fronts", (j + seed) % 4);
        const height = traditional ? 5 : 5.7 + rand() * 4;
        b(mat, dir * (half + 3), height / 2, z, 6, height, 4.58, 1.571);
        if (traditional) {
          b(dark, side, 1.7, z, 0.15, 3.4, 4.55);
          for (let l = -9; l <= 9; l++)
            b(wood, side - dir * 0.09, 1.43, z + l * 0.22, 0.095, 2.86, 0.06);
          for (let l = -4; l <= 4; l++)
            b(iron, side - dir * 0.09, 4, z + l * 0.25, 0.18, 0.91, 0.16);
          b(iron, side, 5, z, 7, 0.24, 4.6);
        } else
          b(
            facadeMap("stores", (seed + j + (dir + 1) * 2) % 8),
            side,
            1.52,
            z,
            0.15,
            3.04,
            4.54,
            1.571,
          );
        b(iron, side - dir * 0.52, 3.23, z, 1.37, 0.16, 4.57);
        if (shopping || k === "shop") {
          const color = [red, accent, "#d5b780", "#364755"][(j + seed) % 4];
          for (let m = -3; m <= 3; m++)
            b(
              m % 2 === 0 && j % 2 === 0 ? plaster : color,
              side - dir * 0.52,
              3.05,
              z + m * 0.62,
              1.2,
              0.35,
              0.607,
            );
          b(
            a.sign(
              ["茶", "珈琲", "麺", "菓子", "食堂", "雑貨"][(j + seed) % 6],
              "#fff5d7",
              color,
            ),
            side - dir * 0.8,
            2.47,
            z + 1.6,
            1.02,
            0.63,
            0.09,
          );
          if (j % 2 === 0) a.pot(g, side - dir * 0.48, 0, z - 0.8, 1.35);
          if (k === "market" || k === "stalls") {
            b(wood, side - dir * 0.8, 0.43, z, 1.38, 0.86, 3.7);
            for (let l = 0; l < 54; l++)
              a.leaf(
                g,
                ["#ec8128", "#a3ab42", "#ae3530"][j % 3],
                side - dir * (0.3 + rand()),
                0.9 + rand() * 0.13,
                z - 1.6 + rand() * 3.2,
                0.21,
                0.18,
                0.22,
              );
          }
          if (k === "chinatown")
            a.leaf(g, red, side - dir * 1.05, 2.43, z, 0.53, 0.72, 0.53);
        }
        if (covered) {
          b("#71807d", side - dir * 0.16, 3.1, z, 0.15, 6.2, 0.15);
          b(iron, side - dir * 0.16, 5.4, z, 0.2, 0.25, 4.62);
          b(
            "#e1dace",
            dir * half * 0.5,
            6.6,
            z,
            half * 1.08,
            0.13,
            0.12,
            0,
            -dir * 0.23,
          );
          b(
            glazing("#bad3dc", 0.49),
            dir * half * 0.5,
            6.7,
            z,
            half * 1.08,
            0.05,
            4.64,
            0,
            -dir * 0.23,
          );
          b(light, dir * half * 0.8, 5.57, z, 0.1, 0.09, 3.9);
        } else if (j % 3 === 0) lantern(side - dir * 0.6, z);
      }
    }
    if (covered || shopping) {
      b(a.sign(name, "#ffe8ae", accent), 0, 4.45, 4, half * 1.8, 1.05, 0.17);
      for (const dir of sides)
        b(iron, dir * (half - 0.5), 2.5, 4, 0.13, 5, 0.16);
    }
    a.streetscape(g, a, 0, 0, -31, 3);
    limit(half - 1.43, -26, 16);
    view("通り", 0.6, 1.63, 12, 0, 2, 1);
    view("路地", -1.1, 1.58, 2, half, 1.8, -3);
    view("振り返る", 0, 1.6, -13, 0, 2.6, 10);
  }
  function raised() {
    const castle = k === "castle",
      shrine = k === "shrine",
      pagoda = k === "pagoda";
    b(texture("tile", "#c4b7a4"), 0, -0.12, 0, 76, 0.24, 75);
    for (let i = 0; i < 32; i++)
      tree(
        (i % 2 ? 1 : -1) * (9 + rand() * 14),
        rand() * 40 - 24,
        6 + rand() * 11,
        i,
      );
    const levels = castle
      ? /松本城|熊本城/.test(name)
        ? 5
        : /小田原|松山城|高知城/.test(name)
          ? 4
          : 3
      : pagoda
        ? 5
        : 1;
    const w = castle ? 14 : pagoda ? 7 : 15;
    const base = castle ? 3.8 : 0.5;
    if (castle) {
      for (let i = 0; i < 10; i++)
        for (let j = -7; j <= 7; j++)
          b(
            texture("cement", "#817e71"),
            j * 1.22 + (i % 2) * 0.3,
            i * 0.38 + 0.19,
            -5 + (9 - i) * 0.18,
            1.205,
            0.371,
            13,
          );
    } else
      for (let i = 0; i < 4; i++)
        b(stone, 0, 0.07 + i * 0.12, 1 - i * 0.38, 7, 0.14, 0.44);
    for (let i = 0; i < levels; i++) {
      const width = w - i * (castle ? 1.9 : 0.15),
        y = base + i * 3.96;
      const color = shrine
        ? red
        : castle
          ? /浜松|熊本|松本|松江/.test(name)
            ? dark
            : plaster
          : dark;
      b(color, 0, y + 1.67, -5, width, 3.34, 10);
      for (let j = -3; j <= 3; j++) {
        const x = (j * width) / 7;
        b(
          castle ? iron : wood,
          x,
          y + 1.6,
          0.05,
          width / 11,
          castle ? 1.05 : 2.73,
          0.11,
        );
        for (let h = -2; h <= 2; h++)
          b(
            castle ? "#4e4740" : dark,
            x + h * 0.105,
            y + 1.6,
            0.14,
            0.05,
            castle ? 1.05 : 2.73,
            0.12,
          );
        if (!castle)
          t(shrine ? red : dark, x, y + 1.66, 0.65, 0.37, 3.33, 0.37);
      }
      if (castle) {
        b(plaster, 0, y + 2.87, 0.17, width, 0.53, 0.19);
        b(iron, 0, y + 3.38, -5, width + 2.4, 0.25, 12.5);
      }
      b(dark, 0, y + 3.24, 0.68, width + 0.9, 0.43, 1.7);
      roof(0, y + 3.4, -4.7, width + 3, 14.3, 0.25);
    }
    if (shrine || k === "gate") {
      for (const dir of sides) t(red, dir * 3.2, 3.4, 8, 0.52, 6.8, 0.52);
      b(red, 0, 5.43, 8, 9, 0.37, 0.39);
      b(red, 0, 6.58, 8, 10, 0.47, 0.58);
      b(iron, 0, 6.91, 8, 10.8, 0.23, 0.84);
      b(gold, 0, 6, 8.22, 1, 0.96, 0.12);
    }
    if (k === "buddha") {
      b(stone, 0, 0.7, 5, 6, 1.4, 5);
      const bronze = "#487468";
      a.leaf(g, bronze, 0, 2, 5, 5.9, 1.7, 4);
      a.leaf(g, bronze, 0, 3.4, 5, 3.4, 3.9, 2.5);
      a.leaf(g, bronze, 0, 5.9, 5, 2.26, 2.52, 2.15);
    }
    for (const dir of sides)
      for (let i = 0; i < 4; i++) lantern(dir * 4.6, 3 + i * 4);
    limit(4, castle ? 4 : k === "buddha" ? 8 : 1.7, 32);
    view(
      "全景",
      castle ? 7 : 2,
      1.7,
      castle || pagoda ? 25 : 18,
      0,
      levels * 1.8 + base,
      0,
    );
    view(castle ? "石垣" : "参道", 2, 1.6, castle ? 11 : 9, 0, 4, 0);
    view("境内から", 0, 1.6, castle ? 6 : 8, 2, 1.7, 16);
  }
  function shore() {
    const hill = has("peak lookout deck cable");
    const garden = has("garden park trees ruins works");
    const canal = has("stream canal riverside");
    const bridge = k === "bridge";
    const rail = has("port lookout deck cable peak light");
    const z0 = 0;
    if (!hill) {
      b(glazing("#367e89"), 0, z0 - 0.42, 0, 340, 0.35, 320);
      for (let j = 0; j < 6; j++)
        a.leaf(
          g,
          ["#709480", "#598375", "#80a697"][j % 3],
          j * 43 - 110,
          z0 - 5,
          -99 - rand() * 15,
          80,
          23 + rand() * 28,
          39,
        );
    }
    if (k === "port") {
      for (let j = 0; j < 64; j++) {
        const h = 1 + rand() * 9;
        b(
          facadeMap("fronts", j % 4),
          rand() * 120 - 60,
          z0 + h * 0.5,
          -81 + rand() * 11,
          3 + rand() * 6,
          h,
          6,
        );
      }
      for (let i = 0; i < 3; i++) {
        const x = i * 17 - 18,
          z = -20 + i * 4;
        b("#e9e8df", x, z0 + 0.36, z, 7, 1, 2);
        b("#dae3da", x, z0 + 1.22, z, 4, 0.8, 1.8);
        b(iron, x, z0 + 1.45, z, 3.8, 0.4, 1.83);
      }
    }
    if (k === "lookout") {
      b(stone, 0, -0.2, 1.85, 63, 0.4, 3.7);
      for (const z of [0.12, 3.58]) fence(-31.2, z, 39);
      for (let x = -30; x <= 30; x += 7)
        b(stone, x, -5.5, 1.82, 1.25, 10.6, 1.7);
      for (let j = 0; j < 60; j++) {
        const theta = j * 0.13;
        for (const dir of sides) {
          const r = 4.5 + dir * 1.2;
          b(
            iron,
            31 + r * Math.sin(theta),
            0.48 - 0.13 * j,
            -2.67 + r * Math.cos(theta),
            0.057,
            1.17,
            0.057,
          );
          b(
            iron,
            31 + r * Math.sin(theta),
            1.08 - 0.13 * j,
            -2.67 + r * Math.cos(theta),
            r * 0.15,
            0.065,
            0.065,
            theta,
            0.17,
          );
        }
        b(
          stone,
          31 + 4.5 * Math.sin(theta),
          -0.13 * j,
          -2.67 + 4.5 * Math.cos(theta),
          0.72,
          0.16,
          2.5,
          theta,
        );
      }
      limit(31, 0.44, 3.26);
      view("歩廊", -6, 1.65, 2.5, 8, 0.1, -1);
      view("尾道水道", 0, 1.68, 0.56, -1, -12, -58);
      view("らせん階段", 28, 2, 1.43, 34, -0.7, 0.1);
      return;
    }
    b(
      hill ? timber : k === "beach" ? "#dcbf8b" : tile,
      0,
      -0.17,
      15,
      72,
      0.34,
      30,
    );
    if (rail || canal) fence(-32, 0.22, 40);
    if (garden) {
      b("#68884c", 0, -0.03, -6, 74, 0.25, 47);
      b(tile, 0, 0.07, -4, 4.35, 0.2, 51);
      for (const dir of sides)
        for (let i = 0; i < 16; i++) {
          tree(dir * (3.5 + rand() * 6), 15 - i * 2.7, 6 + rand() * 5, i);
          if (i % 3 === 0) lantern(dir * 2.33, 13 - i * 2.65, 1.35);
        }
      if (k === "ruins")
        for (let i = 0; i < 6; i++)
          b(stone, 0, i * 0.45, -21, 21 - i * 0.42, 0.43, 4 - i * 0.33);
      if (k === "works") {
        b("#eca623", 0, 3, -11, 7, 3.5, 4.2);
        b(iron, 1.4, 5, -11, 2.6, 1.85, 3);
        for (const x of [-2, 2]) t(iron, x, 1.6, -9, 3.2, 1.5, 3.2, 0, 1.57);
      }
      if (k === "garden") {
        b(glazing("#44837c"), 5, 0.13, -6, 5, 0.05, 13);
        roof(-5, 3, -5, 5, 5);
        for (const i of sides)
          for (const j of sides)
            b(dark, -5 + 2 * i, 1.5, -5 + 2 * j, 0.22, 3, 0.22);
      }
      limit(1.97, k === "works" ? -6 : -17, 16);
      view("園路", 0.93, 1.7, 11, 0, 1.4, -6);
      view("木陰", 0, 1.6, -1, k === "garden" ? 4 : -2, 1.5, -7);
      view("並木", -0.6, 1.6, -9, 1, 2.2, 13);
      return;
    }
    if (bridge) {
      b(wood, 0, 0.12, -10, 5, 0.28, 29);
      for (const dir of sides)
        for (let j = 0; j < 14; j++) {
          b(red, dir * 2.42, 0.86, 3 - j * 2.05, 0.16, 1.22, 0.16);
          b(red, dir * 2.42, 1.4, 2 - j * 2.05, 0.2, 0.2, 2.15);
        }
    }
    if (canal || bridge || k === "lake") {
      const shore = canal ? -10 : bridge ? -23 : -45;
      b("#948d83", 0, -0.6, shore - 9, 95, 1.8, 18);
      for (let j = 0; j < 19; j++) {
        const x = j * 5 - 45;
        tree(x, 0.0 + shore - 2, 5 + rand() * 7, j);
        if (canal) {
          b(plaster, x, 2.35, shore - 4.5, 4.8, 4.58, 5);
          b(dark, x, 1.36, shore - 1.93, 4.8, 2.7, 0.09);
          roof(x, 4.6, shore - 4.5, 5.4, 6);
        }
      }
    }
    if (k === "light") {
      view("灯台", 2, 1.65, 15, -6.5, 4.6, 3);
      edge(-7, 3, 3, 3);
      t(plaster, -7, 4, 3, 3, 8, 3);
      t(iron, -7, 8, 3, 3.7, 0.2, 3.7);
      t(light, -7, 9, 3, 1.75, 1.9, 1.75);
      t(iron, -7, 10, 3, 2.2, 0.25, 2.2);
    }
    for (const i of sides) {
      bench(i * 5, 5);
      lantern(i * 8, 4);
    }
    if (k === "slope") {
      const path = new T.Group();
      g.add(path);
      path.rotation.x = -0.21;
      b(tile, 0, -0.3, -0.15, 7, 0.45, 0.6);
      a.box(path, tile, 0, -0.12, -21, 8, 0.24, 42);
      for (const side of sides)
        for (let j = 0; j < 8; j++) {
          const z = -2 - 5 * j;
          a.tree(path, side * 3.41, 0, z, 5 + (j % 2), j);
          a.box(
            path,
            facadeMap("fronts", j % 4),
            side * 8,
            2.8,
            z,
            5.7,
            5.6,
            4.87,
          );
        }
      view("坂の上", 0, 1.71, 0.7, 0, -7, -34);
    }
    limit(bridge ? 1.95 : 15, bridge ? -21 : 0.6, 18);
    view(
      "全景",
      bridge ? 0.5 : -2,
      2.05,
      bridge || k === "slope" ? 13 : hill ? 1.1 : 5,
      hill ? 11 : 0,
      hill ? -9 : 1,
      hill ? -52 : -7,
    );
    view(
      hill ? "眺望" : bridge ? "橋上" : "水辺",
      0,
      1.62,
      bridge ? -7 : 1,
      bridge ? 7 : canal ? 9 : 3,
      hill ? -5 : 0,
      -14,
    );
    view(
      "別の角度",
      bridge ? -1 : 8,
      1.64,
      bridge ? -14 : 3,
      -6,
      hill ? -1.6 : 1,
      bridge ? 5 : -5,
    );
  }

  function building() {
    const jpn = has("house tea bath"),
      classic = has("western school column church"),
      rail = k === "station",
      tall = has("hotel tower twin clock home");
    const levels =
      k === "twin"
        ? 12
        : k === "tower"
          ? 9
          : k === "hotel"
            ? 6
            : k === "home"
              ? 4
              : k === "clock"
                ? 3
                : jpn
                  ? 1
                  : 2;
    const height = levels * 3.38,
      width = has("clock tower church")
        ? 7
        : jpn
          ? 12
          : rail
            ? 22
            : k === "twin"
              ? 10
              : 16 + (seed % 3) * 2;
    const mat = jpn
      ? dark
      : k === "brick"
        ? brick
        : classic
          ? plaster
          : rail && seed % 3 === 1
            ? wood
            : stone;
    b(tile, 0, -0.1, 3, 100, 0.2, 100);
    if (!jpn && !has("glass brick gallery museum craft music"))
      a.streetscape(g, a, k === "twin" ? 32 : width + 5, 0, -6 - (seed % 9), 4);
    else
      for (let i = 0; i < 20; i++) tree(i * 3 - 29, -14, 10 + rand() * 12, i);
    if (rail) {
      b(iron, 0, 0.01, 5.44, width, 0.015, 0.088);
      b(gold, 0, 0.01, 12, 0.33, 0.015, 22);
    }
    if (k === "clock") {
      for (let y = 2; y < 11; y += 3) roof(0, y, -2, 8.4, 7, 0.16);
    }
    for (const dir of sides)
      for (let i = 0; i < 6; i++)
        tree(
          dir * (0.5 * width + 3 + rand() * 5),
          12 - i * 4.6,
          5 + rand() * 6,
          i,
        );
    for (const center of k === "twin" ? [-9, 9] : [0]) {
      b(mat, center, height / 2, -6, width, height, 12);
      for (let level = 0; level < levels; level++) {
        const n = Math.round(width / 2),
          span = width / n;
        for (let j = 0; j < n; j++) {
          const x = center + span * (j + 0.5) - width / 2,
            y = level * 3.38;
          const big = has("glass station gallery twin hotel");
          const h = big ? 3.14 : level === 0 ? 2.66 : 1.94;
          b(
            jpn ? plaster : glass,
            x,
            y + 1.57,
            0.054,
            span * (big ? 0.96 : 0.75),
            h,
            0.16,
          );
          for (const dir of sides)
            b(
              jpn ? wood : iron,
              x + dir * (big ? 0.47 : 0.37) * span,
              y + 1.58,
              0.155,
              0.055,
              h,
              0.09,
            );
          b(
            jpn ? wood : iron,
            x,
            y + 2.19,
            0.164,
            span * (big ? 0.96 : 0.75),
            0.055,
            0.085,
          );
          if (jpn || k === "craft")
            for (let m = 0; m < 7; m++)
              b(dark, x - 0.69 + m * 0.23, y + 1.55, 0.24, 0.036, 2.88, 0.09);
          if (k === "home" && level > 0) {
            b(glazing("#4a6a7a", 0.88), x, y + 0.48, 0.98, span, 0.99, 0.08);
            b(stone, x, y, 0.5, span, 0.13, 1.1);
          }
        }
        b(mat, center, (level + 1) * 3.38, -5.55, width + 0.43, 0.23, 12);
      }
      if (k === "glass") {
        b(stone, center - width * 0.34, 3.5, 1, width * 0.33, 7.1, 2);
        for (let i = 0; i < 7; i++)
          for (let j = 0; j < 7; j++)
            b(
              "#777974",
              center - width * 0.49 + i * 0.86,
              0.6 + j * 0.96,
              2.004,
              0.056,
              0.056,
              0.012,
            );
      }
      if (
        classic ||
        k === "brick" ||
        (rail && (seed % 2 === 1 || name === "尾道駅")) ||
        jpn
      )
        roof(center, height, -5, width + 1.55, 13.6, rail ? 0.2 : 0.33);
      if (k === "dome") a.leaf(g, glass, center, height, -5, 12, 11, 12);
      if (classic) {
        for (let i = -2; i <= 2; i++) {
          t(plaster, center + i * 1.81, 2.83, 1.4, 0.57, 5.66, 0.57);
          b(plaster, center + i * 1.81, 5.65, 1.4, 0.78, 0.34, 0.78);
        }
        b(plaster, center, 6, 1.42, 9, 0.47, 2);
      }
      if (k === "clock" || k === "church")
        roof(center, height + 1, -4, width + 1, 13, 1.25);
    }
    if (k === "twin") {
      b(stone, 0, height - 1, -4, 31, 2, 9);
      b(glass, 0, height - 0.5, 0.76, 31, 1, 0.5);
    }
    if (rail && (name === "尾道駅" || seed % 3 === 0)) {
      for (let j = -3; j <= 3; j++)
        for (const dir of sides)
          b(
            wood,
            j * 3 + dir * 0.65,
            4.89,
            0.54,
            0.19,
            3.47,
            0.23,
            0,
            -dir * 0.4,
          );
      b(wood, 0, 6.59, 0.66, width, 0.26, 1.4);
    }
    b(jpn ? iron : stone, 0, 3.19, 1.2, Math.min(width, 10), 0.23, 3);
    b(dark, 0, 1.52, 0.31, 3.6, 3.04, 0.38);
    for (const dir of sides) {
      b(glass, dir * 0.79, 1.45, 0.55, 1.52, 2.87, 0.09);
      b(gold, dir * 0.18, 1.2, 0.65, 0.05, 0.72, 0.08);
      b(iron, dir * 2.08, 1.6, 2.28, 0.14, 3.2, 0.14);
      a.pot(g, dir * 2.67, 0, 2, 1.76);
      lantern(dir * 5.64, 5);
      bench(dir * 6, 2.55);
    }
    b(
      a.sign(name, "#fff4da", jpn ? "#3f3024" : accent),
      0,
      3.39,
      2.78,
      Math.min(7.3, Math.max(3.35, name.length * 0.66)),
      0.85,
      0.12,
    );
    b(light, 0, 2.995, 2.4, 4.12, 0.063, 0.12);
    if (k === "church") {
      b(iron, 0, height + 5, 0, 0.17, 2.05, 0.25);
      b(iron, 0, height + 5.24, 0, 1.24, 0.2, 0.25);
    }
    const eye = tall ? Math.min(40, height * 1.12) : jpn ? 12 : 16;
    limit(tall ? 14 : 10, 2.95, eye + 7);
    view(
      "外観",
      k === "glass" ? -6 : seed % 2 ? 4 : -3,
      2,
      eye,
      0,
      tall ? height * 0.43 : jpn ? 2.05 : 3.38,
      0,
    );
    view("入口", -0.85, 1.63, 6.7, 0, 1.92, 0);
    view("斜めから", -9, 1.9, 10, 0, 3.1, 1);
    if (has("tower twin")) {
      for (let i = 0; i < 36; i++)
        b(
          facadeMap("fronts", i % 4),
          rand() * 70 - 35,
          4,
          -22 - rand() * 10,
          6,
          rand() * 12 + 3,
          5,
        );
      b(tile, 0, height - 0.25, -3, 16, 0.5, 9);
      fence(-8, -7, 10);
      view("展望", 0, height + 1.65, -6.55, 0, 0, -26);
      const street = clear;
      clear = (x, z) => (z < 0 ? Math.abs(x) < 7 && z > -6.98 : street(x, z));
    }
  }
  function print(x, y, z, w, h, i, side = 0) {
    const map = a.canvas(512, 384, (c, W, H) => {
      const colors = [
        ["#faf0d9", "#a43729", "#1e555c", "#1c3036"],
        ["#dae4d9", "#deaf57", "#466b82", "#1a3e52"],
        ["#ead9c4", "#c5643c", "#ac8260", "#443434"],
      ][(i + seed) % 3];
      c.fillStyle = colors[0];
      c.fillRect(0, 0, W, H);
      c.fillStyle = colors[1];
      c.beginPath();
      c.arc(117 + ((seed + i * 70) % 244), 131, 64, 0, 7);
      c.fill();
      for (let j = 0; j < 3; j++) {
        c.beginPath();
        c.moveTo(0, H);
        for (let u = 0; u <= W; u += 4)
          c.lineTo(
            u,
            187 +
              j * 54 +
              26 * Math.sin(u / 71 + seed + i + j) +
              12 * Math.sin(u / 28 + i) +
              rand() * 4,
          );
        c.lineTo(W, H);
        c.fillStyle = colors[2 + (j % 2)];
        c.fill();
      }
    });
    const frame = new T.Group();
    frame.position.set(x, y, z);
    frame.rotation.y = side;
    g.add(frame);
    a.box(frame, dark, 0, 0, 0, w + 0.14, h + 0.14, 0.07);
    a.box(frame, new T.MeshBasicMaterial({ map }), 0, 0, 0.042, w, h, 0.016);
  }
  function room() {
    const japanese = has("tea house bath castle"),
      station = k === "station",
      music = k === "music";
    const W = japanese ? 5 : 7,
      D = 7;
    const H = japanese ? 3.2 : 4.5;
    b(japanese ? wood : timber, 0, -0.07, 0, 2 * W, 0.14, D * 2);
    b(wood, 0, H + 0.075, 0, W * 2, 0.15, D * 2);
    b(k === "brick" ? brick : plaster, 0, H / 2, -D, 2 * W, H, 0.2);
    b(stone, 0, H / 2, D, 2 * W, H, 0.2);
    for (let j = -6; j <= 6; j++) {
      b(dark, 0, H - 0.12, j, 2 * W, 0.21, 0.129);
      if (j % 2 === 0) b(light, 0, H - 0.237, j, W * 1.45, 0.04, 0.055);
    }
    for (const dir of sides) {
      b(plaster, W * dir, H / 2, 0, 0.22, H, 14);
      b(dark, W * dir - dir * 0.16, 0.1, 0, 0.13, 0.2, 14);
      for (let i = -2; i <= 2; i++)
        print(
          dir * (W - 0.19),
          1.93,
          2.52 * i,
          1.78,
          1.36,
          3 + i,
          -dir * 1.571,
        );
    }
    for (let i = -2; i <= 2; i++) {
      t(iron, i * 1.54, H - 0.51, -0.3, 0.025, 1, 0.025);
      t(light, i * 1.54, H - 1, -0.3, 0.44, 0.24, 0.44);
    }
    b(a.sign(name, "#ffebbf", accent), 0, H - 0.9, -D + 0.16, 5, 0.83, 0.15);
    if (station) {
      for (let j = -3; j <= 3; j++) {
        s("#586777", j * 1.48, 0.51, -1, 0.47, 1.02, 1.82);
        b("#223345", j * 1.48, 1.02, -1, 0.47, 0.1, 1.72);
        b("+#7befc7", j * 1.48, 1.07, -0.4, 0.27, 0.067, 0.46);
        edge(j * 1.48, -1, 0.47, 1.82);
      }
      b(gold, 0.72, 0.01, 0, 0.34, 0.019, 13.6);
      b(gold, 0, 0.011, 0.84, 13.1, 0.021, 0.33);
      for (const dir of sides) {
        bench(dir * 4.5, 3.22);
        b(
          a.sign("改札　↑　GATES", "#ffffff", "#18394a"),
          dir * 2.74,
          3.13,
          -1.44,
          4,
          0.71,
          0.07,
        );
        for (let j = -2; j <= 2; j++)
          b(glass, dir * 3 + j, 1.42, -6.79, 0.96, 2.79, 0.14);
      }
    } else if (japanese) {
      for (let i = -2; i < 3; i++)
        for (let j = -3; j < 4; j++) {
          b("#565b42", i * 1.86, 0.016, j * 1.9, 1.85, 0.045, 1.88);
          b(
            texture("linen", "#d8ca99"),
            i * 1.86,
            0.045,
            j * 1.9,
            1.76,
            0.045,
            1.88,
          );
        }
      for (let j = -4; j <= 4; j++) {
        b(dark, j, 1.53, -6.8, 0.075, 3, 0.15);
        b("+#f8e7be", j + 0.5, 1.54, -6.85, 0.93, 2.82, 0.06);
      }
      for (let j = 0; j < 11; j++)
        b(wood, 0, 0.27 * j + 0.16, -6.77, 9, 0.028, 0.04);
      if (k === "castle") {
        for (let j = -2; j <= 2; j++) {
          b(dark, 0, 2.86, j * 2, 10, 0.25, 0.24);
          for (const dir of sides)
            b(dark, dir * 3.64, 1.46, j * 2, 0.3, 3, 0.3);
        }
        for (const dir of sides) {
          b(wood, dir * 2.46, 0.51, -1, 1.8, 1, 2);
          b(glazing("#cccacc", 0.27), dir * 2.46, 1.37, -1, 1.8, 0.76, 2);
          edge(dir * 2.46, -1, 1.8, 2);
        }
      } else
        for (let j = -1; j <= 1; j++) {
          const x = j * 2.88;
          s(dark, x, 0.35, -0.91, 2, 0.14, 1.2);
          edge(x, -1, 2, 1.2);
          for (const dir of sides) {
            s(texture("linen", accent), x, 0.14, -0.91 + dir, 0.76, 0.14, 0.7);
            t("#67816b", x, 0.5, -0.91 + dir * 0.36, 0.21, 0.15, 0.21);
          }
        }
      a.pot(g, 3.55, 0, -4, 2.08);
    } else {
      for (const dir of sides) {
        print(dir * 3, 1.65, -6.82, 3.09, 2.1, dir + 1);
        for (let j = -1; j <= 1; j++) {
          const x = dir * 3.9,
            z = j * 3.5;
          if (k === "library" || k === "school") {
            b(dark, x, 1.44, z, 1.8, 2.88, 0.46);
            for (let y = 0; y < 6; y++)
              for (let i = 0; i < 15; i++)
                b(
                  [accent, red, wood, plaster][i % 4],
                  x + (i - 7) * 0.11,
                  0.25 + y * 0.45,
                  z + 0.1,
                  0.096,
                  0.3 + rand() * 0.12,
                  0.37,
                );
          } else if (k === "theater" || k === "church") {
            bench(x, z);
          } else {
            b(plaster, x, 0.49, z, 1.83, 0.98, 1.46);
            b(glazing("#d7ede8", 0.13), x, 1.56, z, 1.81, 1.15, 1.44);
            for (const d of sides) {
              t("#754634", x + d * 0.39, 1.27, z, 0.43, 0.58, 0.43);
              t(gold, x + d * 0.39, 1.57, z, 0.31, 0.085, 0.31);
            }
          }
          edge(x, z, 1.95, 1.64);
        }
      }
      if (k === "rail") {
        b("#23332d", 0, 1.3, -3, 2.8, 2.5, 5);
        b(glass, 0, 1.88, -0.48, 2.53, 0.96, 0.08);
        b(gold, 0, 1.21, -0.48, 2.83, 0.11, 0.08);
        for (const dir of sides) {
          t(light, dir * 0.9, 1, -0.41, 0.34, 0.13, 0.34, 0, 1.57);
          b(iron, dir * 0.98, 0.05, -3, 0.09, 0.1, 5.4);
        }
        edge(0, -3, 3, 5.4);
      } else if (music) {
        const black = glazing("#2b2325");
        s(black, 0, 1, -1.8, 2.65, 0.47, 2.3);
        for (const x of [-1, 1])
          for (const z of [-2.62, -0.99])
            t(black, x, 0.45, z, 0.14, 0.89, 0.14);
        b(black, 0, 0.83, -0.4, 2.69, 0.2, 0.56);
        for (let i = 0; i < 52; i++) {
          const x = (i - 25.5) * 0.049;
          b(plaster, x, 0.971, -0.4, 0.046, 0.056, 0.4);
          if (![2, 6].includes(i % 7))
            b(iron, x + 0.023, 1.027, -0.49, 0.024, 0.05, 0.23);
        }
        b(black, 0, 1.76, -1.8, 2.91, 0.086, 2.39, 0, 0.44);
        edge(0, -1.55, 2.78, 3.03);
      } else bench(0, -1.5);
    }
    limit(W - 0.43, -6.4, 6.45);
    view(
      station
        ? "改札前"
        : k === "castle"
          ? "展示例"
          : japanese
            ? "座敷"
            : "館内",
      station ? 0.74 : 1.12,
      1.58,
      5.55,
      0,
      1.42,
      -2.37,
    );
    view(
      station ? "待合" : japanese ? "窓際" : "展示",
      station ? 2.2 : -1.82,
      1.48,
      station ? 3 : 1.59,
      station ? 4 : music ? 0 : -4,
      1.19,
      station ? 3.5 : -1,
    );
    view("奥から", 1.42, 1.64, -4.8, 0, 1.52, 2.6);
  }
  function furnished() {
    const hotel = k === "hotel",
      home = k === "home",
      cafe = !hotel && !home;
    const item = stop.item || {};
    const multi = home && item.layout.endsWith("LDK");
    const cols = (seed % 3) + 2,
      rows = 3 + ((seed >> 3) & 1);
    const width = home
      ? multi
        ? 5.8
        : 3.6
      : hotel
        ? 3.68 + (seed % 5) * 0.18
        : cols * 2.14 + 2.2;
    const depth = home
      ? Math.max(multi ? 8 : 6.5, item.sqm / width)
      : hotel
        ? 5.95 + (seed % 4) * 0.26
        : rows * 1.96 + 3.8;
    const p = {
      item,
      title: name,
      cafe,
      hotel,
      home,
      width,
      depth,
      cols,
      rows,
      bed: 1.62,
      side: -1,
      finish: home
        ? ["oak", "honey", "slate"][seed % 3]
        : hotel
          ? ["indigo", "ink", "wine"][seed % 3]
          : ["neon", "mint", "honey", "wine"][seed % 4],
    };
    const room = interior(p, a);
    g.add(room.root);
    clear = room.clear;
    for (const [title, x, z, yaw, pitch] of room.views)
      views.push({ title, x, y: 1.52, z, yaw, pitch });
  }
  if (inside) {
    if (
      has(
        "street arcade lane old market stalls warehouse chinatown shop meal hotel home",
      )
    )
      furnished();
    else room();
  } else if (
    has(
      "street arcade lane old market stalls warehouse chinatown shop meal samurai",
    )
  )
    streets();
  else if (has("castle shrine temple pagoda gate buddha")) raised();
  else if (
    has(
      "park garden trees ruins works port beach bridge river riverside stream canal lake lookout deck peak cable slope light",
    )
  )
    shore();
  else building();
  a.finish();
  return {
    root: g,
    views,
    clear,
    entry:
      !inside &&
      stop.inside &&
      !has(
        "castle street arcade lane old market stalls warehouse chinatown shop meal",
      ),
  };
}
