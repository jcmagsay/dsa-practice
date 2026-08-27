import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1887,
  slug: "reduction-operations-to-make-the-array-elements-equal",
  title: "Reduction Operations to Make the Array Elements Equal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
