import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2755,
  slug: "deep-merge-of-two-objects",
  title: "Deep Merge of Two Objects",
  difficulty: "medium",
  url: "https://leetcode.com/problems/deep-merge-of-two-objects/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
