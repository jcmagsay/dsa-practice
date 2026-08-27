import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1444,
  slug: "number-of-ways-of-cutting-a-pizza",
  title: "Number of Ways of Cutting a Pizza",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-of-cutting-a-pizza/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
