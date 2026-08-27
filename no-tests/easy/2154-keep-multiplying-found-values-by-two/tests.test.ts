import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2154,
  slug: "keep-multiplying-found-values-by-two",
  title: "Keep Multiplying Found Values by Two",
  difficulty: "easy",
  url: "https://leetcode.com/problems/keep-multiplying-found-values-by-two/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
