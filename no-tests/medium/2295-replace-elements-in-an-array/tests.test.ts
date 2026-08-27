import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2295,
  slug: "replace-elements-in-an-array",
  title: "Replace Elements in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/replace-elements-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
