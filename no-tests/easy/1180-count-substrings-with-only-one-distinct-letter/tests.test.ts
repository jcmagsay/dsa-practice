import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1180,
  slug: "count-substrings-with-only-one-distinct-letter",
  title: "Count Substrings with Only One Distinct Letter",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-substrings-with-only-one-distinct-letter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
