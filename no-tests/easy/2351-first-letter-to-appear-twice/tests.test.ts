import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2351,
  slug: "first-letter-to-appear-twice",
  title: "First Letter to Appear Twice",
  difficulty: "easy",
  url: "https://leetcode.com/problems/first-letter-to-appear-twice/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
