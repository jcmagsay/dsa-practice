import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1698,
  slug: "number-of-distinct-substrings-in-a-string",
  title: "Number of Distinct Substrings in a String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
