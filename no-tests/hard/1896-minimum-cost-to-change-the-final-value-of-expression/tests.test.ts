import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1896,
  slug: "minimum-cost-to-change-the-final-value-of-expression",
  title: "Minimum Cost to Change the Final Value of Expression",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
