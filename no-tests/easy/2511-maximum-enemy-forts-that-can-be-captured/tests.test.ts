import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2511,
  slug: "maximum-enemy-forts-that-can-be-captured",
  title: "Maximum Enemy Forts That Can Be Captured",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
