import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2101,
  slug: "detonate-the-maximum-bombs",
  title: "Detonate the Maximum Bombs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/detonate-the-maximum-bombs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
