import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2870,
  slug: "minimum-number-of-operations-to-make-array-empty",
  title: "Minimum Number of Operations to Make Array Empty",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-array-empty/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
