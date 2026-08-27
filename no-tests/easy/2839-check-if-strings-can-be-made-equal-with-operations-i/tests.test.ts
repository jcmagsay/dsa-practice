import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2839,
  slug: "check-if-strings-can-be-made-equal-with-operations-i",
  title: "Check if Strings Can be Made Equal With Operations I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
