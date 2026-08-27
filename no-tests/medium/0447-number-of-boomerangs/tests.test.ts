import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 447,
  slug: "number-of-boomerangs",
  title: "Number of Boomerangs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-boomerangs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
