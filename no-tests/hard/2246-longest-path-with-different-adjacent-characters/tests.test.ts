import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2246,
  slug: "longest-path-with-different-adjacent-characters",
  title: "Longest Path With Different Adjacent Characters",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-path-with-different-adjacent-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
