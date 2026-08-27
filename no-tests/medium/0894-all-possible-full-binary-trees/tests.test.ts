import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 894,
  slug: "all-possible-full-binary-trees",
  title: "All Possible Full Binary Trees",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-possible-full-binary-trees/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
