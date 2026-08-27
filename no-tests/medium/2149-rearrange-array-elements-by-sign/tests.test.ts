import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2149,
  slug: "rearrange-array-elements-by-sign",
  title: "Rearrange Array Elements by Sign",
  difficulty: "medium",
  url: "https://leetcode.com/problems/rearrange-array-elements-by-sign/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
