import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1881,
  slug: "maximum-value-after-insertion",
  title: "Maximum Value after Insertion",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-value-after-insertion/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
