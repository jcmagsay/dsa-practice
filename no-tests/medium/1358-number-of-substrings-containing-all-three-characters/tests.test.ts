import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1358,
  slug: "number-of-substrings-containing-all-three-characters",
  title: "Number of Substrings Containing All Three Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
