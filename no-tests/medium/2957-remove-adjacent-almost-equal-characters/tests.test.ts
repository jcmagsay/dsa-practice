import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2957,
  slug: "remove-adjacent-almost-equal-characters",
  title: "Remove Adjacent Almost-Equal Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-adjacent-almost-equal-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
