import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 893,
  slug: "groups-of-special-equivalent-strings",
  title: "Groups of Special-Equivalent Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/groups-of-special-equivalent-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
