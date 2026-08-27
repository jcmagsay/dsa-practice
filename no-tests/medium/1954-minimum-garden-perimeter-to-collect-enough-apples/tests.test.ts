import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1954,
  slug: "minimum-garden-perimeter-to-collect-enough-apples",
  title: "Minimum Garden Perimeter to Collect Enough Apples",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-garden-perimeter-to-collect-enough-apples/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
