import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1992,
  slug: "find-all-groups-of-farmland",
  title: "Find All Groups of Farmland",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-groups-of-farmland/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
