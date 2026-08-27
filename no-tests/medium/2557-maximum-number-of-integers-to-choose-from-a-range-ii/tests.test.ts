import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2557,
  slug: "maximum-number-of-integers-to-choose-from-a-range-ii",
  title: "Maximum Number of Integers to Choose From a Range II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
