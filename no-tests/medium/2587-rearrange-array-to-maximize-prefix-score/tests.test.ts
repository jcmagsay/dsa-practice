import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2587,
  slug: "rearrange-array-to-maximize-prefix-score",
  title: "Rearrange Array to Maximize Prefix Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/rearrange-array-to-maximize-prefix-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
