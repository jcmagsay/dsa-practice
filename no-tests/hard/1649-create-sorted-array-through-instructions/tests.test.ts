import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1649,
  slug: "create-sorted-array-through-instructions",
  title: "Create Sorted Array through Instructions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/create-sorted-array-through-instructions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
