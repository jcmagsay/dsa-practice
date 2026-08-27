import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3346,
  slug: "maximum-frequency-of-an-element-after-performing-operations-i",
  title: "Maximum Frequency of an Element After Performing Operations I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-frequency-of-an-element-after-performing-operations-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
