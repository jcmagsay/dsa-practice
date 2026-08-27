import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1852,
  slug: "distinct-numbers-in-each-subarray",
  title: "Distinct Numbers in Each Subarray",
  difficulty: "medium",
  url: "https://leetcode.com/problems/distinct-numbers-in-each-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
