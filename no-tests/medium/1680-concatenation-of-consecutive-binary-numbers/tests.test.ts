import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1680,
  slug: "concatenation-of-consecutive-binary-numbers",
  title: "Concatenation of Consecutive Binary Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
