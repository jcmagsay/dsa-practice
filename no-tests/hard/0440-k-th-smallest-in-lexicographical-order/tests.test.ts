import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 440,
  slug: "k-th-smallest-in-lexicographical-order",
  title: "K-th Smallest in Lexicographical Order",
  difficulty: "hard",
  url: "https://leetcode.com/problems/k-th-smallest-in-lexicographical-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
