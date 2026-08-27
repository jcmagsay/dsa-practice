import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 828,
  slug: "count-unique-characters-of-all-substrings-of-a-given-string",
  title: "Count Unique Characters of All Substrings of a Given String",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-unique-characters-of-all-substrings-of-a-given-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
