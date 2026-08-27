import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2917,
  slug: "find-the-k-or-of-an-array",
  title: "Find the K-or of an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-k-or-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
