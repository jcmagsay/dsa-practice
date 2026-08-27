import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2053,
  slug: "kth-distinct-string-in-an-array",
  title: "Kth Distinct String in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/kth-distinct-string-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
