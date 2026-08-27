import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1095,
  slug: "find-in-mountain-array",
  title: "Find in Mountain Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-in-mountain-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
