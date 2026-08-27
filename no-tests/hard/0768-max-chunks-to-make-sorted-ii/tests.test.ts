import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 768,
  slug: "max-chunks-to-make-sorted-ii",
  title: "Max Chunks To Make Sorted II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/max-chunks-to-make-sorted-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
