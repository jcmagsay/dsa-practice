import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1203,
  slug: "sort-items-by-groups-respecting-dependencies",
  title: "Sort Items by Groups Respecting Dependencies",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
