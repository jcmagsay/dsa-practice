import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2163,
  slug: "minimum-difference-in-sums-after-removal-of-elements",
  title: "Minimum Difference in Sums After Removal of Elements",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
