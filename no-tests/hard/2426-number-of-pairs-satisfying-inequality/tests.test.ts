import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2426,
  slug: "number-of-pairs-satisfying-inequality",
  title: "Number of Pairs Satisfying Inequality",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-pairs-satisfying-inequality/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
