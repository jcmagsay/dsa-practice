import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1471,
  slug: "the-k-strongest-values-in-an-array",
  title: "The k Strongest Values in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-k-strongest-values-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
