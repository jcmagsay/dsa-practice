import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1619,
  slug: "mean-of-array-after-removing-some-elements",
  title: "Mean of Array After Removing Some Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/mean-of-array-after-removing-some-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
