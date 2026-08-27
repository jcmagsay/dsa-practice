import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3135,
  slug: "equalize-strings-by-adding-or-removing-characters-at-ends",
  title: "Equalize Strings by Adding or Removing Characters at Ends",
  difficulty: "medium",
  url: "https://leetcode.com/problems/equalize-strings-by-adding-or-removing-characters-at-ends/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
