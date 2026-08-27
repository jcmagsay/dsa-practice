import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2778,
  slug: "sum-of-squares-of-special-elements",
  title: "Sum of Squares of Special Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-squares-of-special-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
