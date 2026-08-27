import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1737,
  slug: "change-minimum-characters-to-satisfy-one-of-three-conditions",
  title: "Change Minimum Characters to Satisfy One of Three Conditions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/change-minimum-characters-to-satisfy-one-of-three-conditions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
