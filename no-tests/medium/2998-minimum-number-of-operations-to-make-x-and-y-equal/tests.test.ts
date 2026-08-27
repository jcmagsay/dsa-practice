import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2998,
  slug: "minimum-number-of-operations-to-make-x-and-y-equal",
  title: "Minimum Number of Operations to Make X and Y Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-x-and-y-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
