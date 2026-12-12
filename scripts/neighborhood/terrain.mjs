import { regions } from "./regions.js";
import { prepare } from "../stay-planner/journeys/prepare.mjs";
for (const [id, r] of Object.entries(regions)) {
  try {
    await prepare(id, r);
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
