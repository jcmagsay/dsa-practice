import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 869,
  slug: "reordered-power-of-2",
  title: "Reordered Power of 2",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reordered-power-of-2/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
