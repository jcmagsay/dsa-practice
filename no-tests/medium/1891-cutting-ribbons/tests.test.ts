import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1891,
  slug: "cutting-ribbons",
  title: "Cutting Ribbons",
  difficulty: "medium",
  url: "https://leetcode.com/problems/cutting-ribbons/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
