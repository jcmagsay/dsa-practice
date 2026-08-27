import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1409,
  slug: "queries-on-a-permutation-with-key",
  title: "Queries on a Permutation With Key",
  difficulty: "medium",
  url: "https://leetcode.com/problems/queries-on-a-permutation-with-key/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
