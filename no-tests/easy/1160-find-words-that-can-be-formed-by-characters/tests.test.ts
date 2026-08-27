import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1160,
  slug: "find-words-that-can-be-formed-by-characters",
  title: "Find Words That Can Be Formed by Characters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
