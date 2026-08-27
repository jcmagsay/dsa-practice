import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1876,
  slug: "substrings-of-size-three-with-distinct-characters",
  title: "Substrings of Size Three with Distinct Characters",
  difficulty: "easy",
  url: "https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
