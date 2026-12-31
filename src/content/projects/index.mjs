import { studentsApp } from "./students-app.mjs";
import { spreadsheetPrototype } from "./spreadsheet-prototype.mjs";
import { plannerApp } from "./planner-app.mjs";
import { weatherApp } from "./weather-app.mjs";
import { truckx } from "./truckx.mjs";
import { abbeyRoadStudios } from "./abbey-road-studios.mjs";
import { uamp } from "./uamp.mjs";
import { inmusik } from "./inmusik.mjs";
import { wholeworldband } from "./wholeworldband.mjs";

export const CODING_PROJECTS = [
  studentsApp,
  spreadsheetPrototype,
  plannerApp,
  weatherApp,
];

export const DESIGN_PROJECTS = [
  truckx,
  abbeyRoadStudios,
  uamp,
  inmusik,
  wholeworldband,
];

export const ALL_PROJECTS = [...CODING_PROJECTS, ...DESIGN_PROJECTS];

export function getMoreProjectsFor(project) {
  const list = project.category === "coding" ? CODING_PROJECTS : DESIGN_PROJECTS;
  return list.filter((item) => item.slug !== project.slug);
}
