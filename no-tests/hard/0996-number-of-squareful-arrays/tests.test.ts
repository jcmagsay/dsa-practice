import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 996,
  slug: "number-of-squareful-arrays",
  title: "Number of Squareful Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-squareful-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
