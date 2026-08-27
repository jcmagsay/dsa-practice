import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2040,
  slug: "kth-smallest-product-of-two-sorted-arrays",
  title: "Kth Smallest Product of Two Sorted Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
