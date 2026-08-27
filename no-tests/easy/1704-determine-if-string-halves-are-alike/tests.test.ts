import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1704,
  slug: "determine-if-string-halves-are-alike",
  title: "Determine if String Halves Are Alike",
  difficulty: "easy",
  url: "https://leetcode.com/problems/determine-if-string-halves-are-alike/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
