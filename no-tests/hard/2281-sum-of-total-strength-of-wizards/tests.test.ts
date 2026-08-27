import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2281,
  slug: "sum-of-total-strength-of-wizards",
  title: "Sum of Total Strength of Wizards",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-total-strength-of-wizards/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
