import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3347,
  slug: "maximum-frequency-of-an-element-after-performing-operations-ii",
  title: "Maximum Frequency of an Element After Performing Operations II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
