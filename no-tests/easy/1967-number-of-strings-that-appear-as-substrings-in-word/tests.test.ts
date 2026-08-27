import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1967,
  slug: "number-of-strings-that-appear-as-substrings-in-word",
  title: "Number of Strings That Appear as Substrings in Word",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-strings-that-appear-as-substrings-in-word/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
