import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 990,
  slug: "satisfiability-of-equality-equations",
  title: "Satisfiability of Equality Equations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/satisfiability-of-equality-equations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
