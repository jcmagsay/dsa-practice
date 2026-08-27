import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 320,
  slug: "generalized-abbreviation",
  title: "Generalized Abbreviation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/generalized-abbreviation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
