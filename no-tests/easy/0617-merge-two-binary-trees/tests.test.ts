import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 617,
  slug: "merge-two-binary-trees",
  title: "Merge Two Binary Trees",
  difficulty: "easy",
  url: "https://leetcode.com/problems/merge-two-binary-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
