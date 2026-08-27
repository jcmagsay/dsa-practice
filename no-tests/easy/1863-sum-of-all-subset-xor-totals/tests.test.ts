import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1863,
  slug: "sum-of-all-subset-xor-totals",
  title: "Sum of All Subset XOR Totals",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-all-subset-xor-totals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
