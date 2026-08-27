import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2618,
  slug: "check-if-object-instance-of-class",
  title: "Check if Object Instance of Class",
  difficulty: "medium",
  url: "https://leetcode.com/problems/check-if-object-instance-of-class/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
