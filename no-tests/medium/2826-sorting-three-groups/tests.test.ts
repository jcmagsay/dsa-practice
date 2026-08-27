import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2826,
  slug: "sorting-three-groups",
  title: "Sorting Three Groups",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sorting-three-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
