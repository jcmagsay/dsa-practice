import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 149,
  slug: "max-points-on-a-line",
  title: "Max Points on a Line",
  difficulty: "hard",
  url: "https://leetcode.com/problems/max-points-on-a-line/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
