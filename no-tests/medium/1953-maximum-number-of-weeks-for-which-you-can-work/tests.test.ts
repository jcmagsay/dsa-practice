import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1953,
  slug: "maximum-number-of-weeks-for-which-you-can-work",
  title: "Maximum Number of Weeks for Which You Can Work",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
