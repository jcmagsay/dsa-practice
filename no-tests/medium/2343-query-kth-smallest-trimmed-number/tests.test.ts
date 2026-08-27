import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2343,
  slug: "query-kth-smallest-trimmed-number",
  title: "Query Kth Smallest Trimmed Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/query-kth-smallest-trimmed-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
