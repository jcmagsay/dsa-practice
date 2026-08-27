import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1748,
  slug: "sum-of-unique-elements",
  title: "Sum of Unique Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-unique-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
