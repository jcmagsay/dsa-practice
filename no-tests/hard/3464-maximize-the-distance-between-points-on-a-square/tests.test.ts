import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3464,
  slug: "maximize-the-distance-between-points-on-a-square",
  title: "Maximize the Distance Between Points on a Square",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
