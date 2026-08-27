import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1163,
  slug: "last-substring-in-lexicographical-order",
  title: "Last Substring in Lexicographical Order",
  difficulty: "hard",
  url: "https://leetcode.com/problems/last-substring-in-lexicographical-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
