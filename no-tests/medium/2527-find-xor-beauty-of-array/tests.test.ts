import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2527,
  slug: "find-xor-beauty-of-array",
  title: "Find Xor-Beauty of Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-xor-beauty-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
