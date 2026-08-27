import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 940,
  slug: "distinct-subsequences-ii",
  title: "Distinct Subsequences II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/distinct-subsequences-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
