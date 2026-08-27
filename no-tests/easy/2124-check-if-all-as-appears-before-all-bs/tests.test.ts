import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2124,
  slug: "check-if-all-as-appears-before-all-bs",
  title: "Check if All A's Appears Before All B's",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
