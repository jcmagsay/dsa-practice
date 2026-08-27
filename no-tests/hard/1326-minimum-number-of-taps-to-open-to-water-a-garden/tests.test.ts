import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1326,
  slug: "minimum-number-of-taps-to-open-to-water-a-garden",
  title: "Minimum Number of Taps to Open to Water a Garden",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
