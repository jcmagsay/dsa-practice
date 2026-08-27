import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1844,
  slug: "replace-all-digits-with-characters",
  title: "Replace All Digits with Characters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/replace-all-digits-with-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
