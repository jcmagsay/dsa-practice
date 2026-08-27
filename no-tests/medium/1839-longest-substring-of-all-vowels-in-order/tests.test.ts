import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1839,
  slug: "longest-substring-of-all-vowels-in-order",
  title: "Longest Substring Of All Vowels in Order",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
