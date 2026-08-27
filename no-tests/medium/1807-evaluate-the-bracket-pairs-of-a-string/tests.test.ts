import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1807,
  slug: "evaluate-the-bracket-pairs-of-a-string",
  title: "Evaluate the Bracket Pairs of a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/evaluate-the-bracket-pairs-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
