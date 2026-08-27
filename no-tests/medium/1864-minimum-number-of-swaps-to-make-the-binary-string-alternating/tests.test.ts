import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1864,
  slug: "minimum-number-of-swaps-to-make-the-binary-string-alternating",
  title: "Minimum Number of Swaps to Make the Binary String Alternating",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
