import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 988,
  slug: "smallest-string-starting-from-leaf",
  title: "Smallest String Starting From Leaf",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-string-starting-from-leaf/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
