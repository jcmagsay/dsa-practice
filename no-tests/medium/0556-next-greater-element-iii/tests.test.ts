import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 556,
  slug: "next-greater-element-iii",
  title: "Next Greater Element III",
  difficulty: "medium",
  url: "https://leetcode.com/problems/next-greater-element-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
