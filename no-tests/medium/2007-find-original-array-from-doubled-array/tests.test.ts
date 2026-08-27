import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2007,
  slug: "find-original-array-from-doubled-array",
  title: "Find Original Array From Doubled Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-original-array-from-doubled-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
